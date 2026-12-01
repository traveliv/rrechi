import { NextResponse } from 'next/server';

/**
 * Лист ожидания: почта и возраст. Хранилища ещё нет (данные — в России, 152-ФЗ; opora/perenos-iz-starogo),
 * поэтому адрес приёма задаётся переменной WAITLIST_WEBHOOK_URL. Без неё честно отвечаем «не настроено» —
 * форма покажет маме, что отправить не получилось, а не сделает вид, что всё сохранено.
 */
export async function POST(request: Request) {
  let body: { email?: unknown; age?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'bad_json' }, { status: 400 });
  }

  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const age = typeof body.age === 'string' ? body.age : '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return NextResponse.json({ error: 'bad_email' }, { status: 400 });
  }
  if (!['0-6', '6-12', '1-2', '2-3'].includes(age)) {
    return NextResponse.json({ error: 'bad_age' }, { status: 400 });
  }

  const target = process.env.WAITLIST_WEBHOOK_URL;
  if (!target) return NextResponse.json({ error: 'not_configured' }, { status: 501 });

  const res = await fetch(target, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, age, at: new Date().toISOString() }),
  });
  return res.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: 'upstream' }, { status: 502 });
}
