/** الأنواع المشتركة لطبقة البيانات. */

export type BilingualText = {
  ar: string;
  en: string;
};

export type Slug = string;

export type Locale = 'ar' | 'en';

/** علامة placeholder صريحة للمحتوى قيد التحديث من الإدارة. */
export type Pending = {
  __pending: true;
  /** ما الحقل الذي لم يصل بعد. يُعرض للزائر مع نص «قيد التحديث من الإدارة». */
  describe: BilingualText;
};

export function pending(describeAr: string, describeEn: string): Pending {
  return {
    __pending: true,
    describe: { ar: describeAr, en: describeEn },
  };
}

export function isPending<T>(value: T | Pending): value is Pending {
  return (
    typeof value === 'object' &&
    value !== null &&
    '__pending' in value &&
    (value as Pending).__pending === true
  );
}
