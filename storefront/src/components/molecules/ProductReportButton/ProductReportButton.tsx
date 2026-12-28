'use client';

import { Button } from '@/components/atoms';
import { useState } from 'react';
import { Modal } from '../Modal/Modal';
import { ReportListingForm } from '../ReportListingForm/ReportListingForm';
import { getStorefrontStrings } from '@/lib/storefront-i18n';

export const ProductReportButton = ({
  locale,
}: {
  locale?: string;
}) => {
  const [openModal, setOpenModal] = useState(false);
  const strings = getStorefrontStrings(locale);
  return (
    <>
      <Button
        className='uppercase label-md'
        variant='tonal'
        onClick={() => setOpenModal(true)}
      >
        {strings.product.reportListing}
      </Button>
      {openModal && (
        <Modal
          heading={strings.product.reportListing}
          onClose={() => setOpenModal(false)}
        >
          <ReportListingForm
            locale={locale}
            onClose={() => setOpenModal(false)}
          />
        </Modal>
      )}
    </>
  );
};
