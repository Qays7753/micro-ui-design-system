/**
 * DriverScreen — هيكل واجهة السائق (المجموعة 4، مواصفة 3.3 الجزء 9.0):
 * ContextBar main (مربع الحساب بصورة السائق، والإشعارات و«اسأل»)، وبلا
 * PageHeader — التبويب نفسه يعرّف الشاشة، وأجسام التبويبات الأربعة
 * (D-05 الطلبات، وD-08 عملي، وD-11 سجلّي، وD-13 ملفي) من
 * DriverScreens، وتفاصيل الحجز (D-06/D-09) شاشة فرعية بذاتها.
 *
 * التبديل عبر TabBar الأربعة (SimTabBar) على مفاتيح الشاشات نفسها:
 * driverOrders/myJobs/driverLog/driverMine — لا مبدّل داخلي بعد الآن.
 */
import { ContextBarShell } from '../parts';
import { useSim } from '../../state/store';
import { SCREEN_NAMES } from '../../texts';
import { DriverRequestsScreen, DriverWorkScreen, DriverLogScreen, DriverMineScreen } from './DriverScreens';

export function DriverScreen() {
  const state = useSim();
  const screen = state.ui.screen;
  // D-05/D-08/D-11/D-13 بحسب التبويب النشط.
  const body =
    screen === 'myJobs' ? (
      <DriverWorkScreen />
    ) : screen === 'driverLog' ? (
      <DriverLogScreen />
    ) : screen === 'driverMine' ? (
      <DriverMineScreen />
    ) : (
      <DriverRequestsScreen />
    );
  const bodyAttr =
    screen === 'myJobs' ? 'myJobs' : screen === 'driverLog' ? 'driverLog' : screen === 'driverMine' ? 'driverMine' : 'driverOrders';

  return (
    <div className="sim-screen" data-sim-screen-body={bodyAttr}>
      {/* 9.0: الشريط الرئيسي ولا PageHeader — h1 مخفي (اسم التبويب يعرفه). */}
      <ContextBarShell variant="main" />
      <div className="sim-screen__body">
        <h1 className="sim-screen__h1">{SCREEN_NAMES[screen]}</h1>
        {body}
      </div>
    </div>
  );
}
