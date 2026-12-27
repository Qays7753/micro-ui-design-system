/**
 * menuPersist.ts — الجزء 2 (الأثر المحفوظ): القائمة الجديدة تحفظ على
 * الجهاز ما يغيّره المستخدم منها (المحاكاة تحفظ على الجهاز — مسموح
 * فيها وحدها، كالنموذج orders-view): تحريرات الإعدادات، الصور، إخفاء
 * المبالغ، مفاتيح الإشعارات، والمشروع المختار. مفتاح واحد، قراءة
 * محصّنة try/catch بلا تخزين في بيئة بلاه.
 */
import type { SimState } from './types';

const KEY = 'micro-sim:menu-settings';

type MenuSettings = {
  settingsEdits?: SimState['ui']['settingsEdits'];
  photos?: SimState['photos'];
  amountsHidden?: boolean;
  notify?: SimState['ui']['notifyPrefs'];
  project?: string;
};

export function loadMenuSettings(): MenuSettings {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return {};
    return JSON.parse(raw) as MenuSettings;
  } catch {
    // بيئة بلا تخزين أو قيمة تالفة: الجلسة الافتراضية كما هي.
    return {};
  }
}

export function saveMenuSettings(s: SimState): void {
  try {
    const payload: MenuSettings = {
      settingsEdits: s.ui.settingsEdits,
      photos: s.photos,
      amountsHidden: s.amountsHidden,
      notify: s.ui.notifyPrefs,
      project: s.project,
    };
    window.localStorage.setItem(KEY, JSON.stringify(payload));
  } catch {
    // بيئة بلا تخزين: لا شيء يُحفظ، والجلسة تعمل.
  }
}
