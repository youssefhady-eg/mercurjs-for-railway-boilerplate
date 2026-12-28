import { formatDistanceToNow } from 'date-fns';
import { ar } from 'date-fns/locale';
import {
  formatStorefrontString,
  getStorefrontStrings,
  isArabicLocale,
} from '@/lib/storefront-i18n';

export const ProductPostedDate = async ({
  posted,
  locale,
}: {
  posted: string | null;
  locale?: string;
}) => {
  const strings = getStorefrontStrings(locale);
  const postedDate = formatDistanceToNow(
    new Date(posted || ''),
    {
      addSuffix: true,
      locale: isArabicLocale(locale) ? ar : undefined,
    }
  );

  return (
    <p className='label-md text-secondary'>
      {formatStorefrontString(strings.product.posted, {
        time: postedDate,
      })}
    </p>
  );
};
