/**
 * قرار المالك (رقم التواصل): المحاكاة عامة فكل رقم يُتصل به فيها رقم
 * المالك نفسه (اتصال وواتساب معاً). الاختبار يثبت أن بيانات التواصل
 * كلها — إعلانات السوق وسائقوه في التوصيل والدليل وحجوزاته — تحمل
 * الثابت المشترك الواحد، وأن لا رقم تجريبي بقي في أي حقل اتصال.
 * ما لا يمسه القرار (أمثلة الكتابة ورسائل الخطأ وأرقام اختبارات
 * ds/src وعينات المختبر وما يكتبه المستخدم) خارج هذه البيانات.
 */
import { describe, expect, it } from 'vitest';
import { MARKET_LISTINGS } from './marketData';
import { DRIVERS } from './delivery';
import { BOOKING_DRIVERS, BOOKINGS } from './bookings';
import { OWNER_CONTACT_PHONE } from './contact';

/** كل الأرقام التجريبية التي كانت في بيانات التواصل قبل القرار. */
const TRIAL_NUMBERS = [
  '0791234567',
  '079 123 4567',
  '0785550142',
  '078 555 0142',
  '0785551234',
  '0773339876',
  '062345678',
  '0798882244',
  '0790001122',
  '0795432100',
  '0796644220',
  '0793344012',
  '0784409127',
  '0778263445',
  '0795510438',
  '0777001133',
  '0776592210',
  '0791277004',
  '0789931572',
  '0791112233',
  '0793444555',
  '0795556677',
  '0798889900',
  '0796667744',
  '0792223311',
  '0799990011',
];

const digitsOf = (p: string) => p.replace(/\D/g, '');

describe('قرار المالك: رقم التواصل المشترك في بيانات المحاكاة', () => {
  it('إعلانات السوق كلها تحمل رقم المالك — اتصالاً وواتساب', () => {
    expect(MARKET_LISTINGS.length).toBeGreaterThan(0);
    for (const l of MARKET_LISTINGS) {
      expect(digitsOf(l.phone), `إعلان ${l.id}`).toBe(OWNER_CONTACT_PHONE);
    }
  });

  it('سائقا التوصيل يحملان رقم المالك', () => {
    expect(DRIVERS.length).toBe(2);
    for (const d of DRIVERS) {
      expect(digitsOf(d.phone), `سائق ${d.id}`).toBe(OWNER_CONTACT_PHONE);
    }
  });

  it('سائقو الدليل كلهم يحملون رقم المالك', () => {
    expect(BOOKING_DRIVERS.length).toBeGreaterThan(5);
    for (const d of BOOKING_DRIVERS) {
      expect(digitsOf(d.phone), `سائق ${d.id}`).toBe(OWNER_CONTACT_PHONE);
    }
  });

  it('حواصل الحجز (اسأل عن والمستلم) تحمل رقم المالك', () => {
    let contacts = 0;
    for (const b of BOOKINGS) {
      if (b.from.contact) {
        expect(digitsOf(b.from.contact.phone), `حجز ${b.id} — من`).toBe(OWNER_CONTACT_PHONE);
        contacts++;
      }
      if (b.to?.contact) {
        expect(digitsOf(b.to.contact.phone), `حجز ${b.id} — إلى`).toBe(OWNER_CONTACT_PHONE);
        contacts++;
      }
    }
    expect(contacts).toBeGreaterThan(10);
  });

  it('لا رقم تجريبي بقي في بيانات التواصل الثلاثة', () => {
    const sources = [
      ...MARKET_LISTINGS.map((l) => ({ where: `إعلان ${l.id}`, phone: l.phone })),
      ...DRIVERS.map((d) => ({ where: `سائق ${d.id}`, phone: d.phone })),
      ...BOOKING_DRIVERS.map((d) => ({ where: `سائق ${d.id}`, phone: d.phone })),
      ...BOOKINGS.flatMap((b) => [
        { where: `حجز ${b.id} — من`, phone: b.from.contact?.phone ?? '' },
        { where: `حجز ${b.id} — إلى`, phone: b.to?.contact?.phone ?? '' },
      ]),
    ];
    for (const { where, phone } of sources) {
      expect(TRIAL_NUMBERS.includes(phone), `${where} ما زال يحمل رقماً تجريبياً: ${phone}`).toBe(false);
    }
  });

  it('الرقم صيغة أردنية صحيحة يمر عليها تحويل الاتصال الدولي', () => {
    // «اتصل» يعطي tel:+962777717753 و«واتساب» https://wa.me/962777717753
    // — التحويل نفسه الذي تبنيه ContactBar من الرقم المحلي.
    expect(OWNER_CONTACT_PHONE).toMatch(/^07[789]\d{7}$/);
    expect(`+962${OWNER_CONTACT_PHONE.replace(/^0/, '')}`).toBe('+962777717753');
  });
});
