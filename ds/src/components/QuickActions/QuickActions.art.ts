/**
 * QuickActions.art.ts — رسومات الأقسام العشرون (MARKET 2.0 §1.4.1، القرار
 * 91 «النسخ أولاً»). الملفات منقولة كما هي من
 * micro-r3-2/3-market/category-art (مساحة 64×64، الرسم بين 4 و60، مسطّح
 * بلا حدود ولا ظل، ألوان النموذج خاماً داخل الـSVG — .svg لا يمسّه
 * ds-raw-values كما في رسوم StartArt) — لا إعادة رسم ولا تعديل.
 *
 * المفتاح اسم الملف نفسه (رقم ترتيب القسم في جدول 3.7 + الاسم)؛ و«all»
 * رسمة مربع «كل الأقسام». الربط بين مفتاح القسم في التطبيق واسم الرسمة
 * مسؤولية التطبيق (نمط ربط الأيقونات نفسه في marketParts) — المكتبة تعرض
 * الرسمة التي أعطيت إياها ولا تعرف أسماء الأقسام.
 */
import packaging from './art/01-packaging.svg?raw';
import food from './art/02-food.svg?raw';
import produce from './art/03-produce.svg?raw';
import fabric from './art/04-fabric.svg?raw';
import wood from './art/05-wood.svg?raw';
import building from './art/06-building.svg?raw';
import printing from './art/07-printing.svg?raw';
import cleaning from './art/08-cleaning.svg?raw';
import beauty from './art/09-beauty.svg?raw';
import tools from './art/10-tools.svg?raw';
import restaurant from './art/11-restaurant.svg?raw';
import industrial from './art/12-industrial.svg?raw';
import shopFitting from './art/13-shop-fitting.svg?raw';
import salonClinic from './art/14-salon-clinic.svg?raw';
import devices from './art/15-devices.svg?raw';
import maintenance from './art/16-maintenance.svg?raw';
import transport from './art/17-transport.svg?raw';
import contracting from './art/18-contracting.svg?raw';
import business from './art/19-business.svg?raw';
import other from './art/20-other.svg?raw';
import all from './art/all.svg?raw';

/** الرسوم العشرون + «كل الأقسام»، بأسماء ملفاتها. */
export const CATEGORY_ART: Readonly<Record<string, string>> = {
  '01-packaging': packaging,
  '02-food': food,
  '03-produce': produce,
  '04-fabric': fabric,
  '05-wood': wood,
  '06-building': building,
  '07-printing': printing,
  '08-cleaning': cleaning,
  '09-beauty': beauty,
  '10-tools': tools,
  '11-restaurant': restaurant,
  '12-industrial': industrial,
  '13-shop-fitting': shopFitting,
  '14-salon-clinic': salonClinic,
  '15-devices': devices,
  '16-maintenance': maintenance,
  '17-transport': transport,
  '18-contracting': contracting,
  '19-business': business,
  '20-other': other,
  'all': all,
};
