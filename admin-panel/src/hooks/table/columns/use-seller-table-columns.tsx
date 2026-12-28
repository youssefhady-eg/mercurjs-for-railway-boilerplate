import { createColumnHelper } from "@tanstack/react-table";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

import { formatDate } from "../../../lib/date";
import { VendorSeller } from "../../../types";
import { SellerStatusBadge } from "../../../components/common/seller-status-badge";

const columnHelper = createColumnHelper<VendorSeller>();

export const useSellersTableColumns = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.toLowerCase().startsWith("ar");

  const formatCreatedAt = (value: string | Date | undefined) => {
    if (!isArabic) {
      return formatDate(value);
    }
    if (!value) {
      return t("sellers.fields.unknown", "غير معروف");
    }
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return String(value);
    }
    return format(date, "d MMMM yyyy", { locale: ar });
  };

  return useMemo(
    () => [
      columnHelper.display({
        id: "email",
        header: t("sellers.fields.email"),
        cell: ({ row }) => row.original.email,
      }),
      columnHelper.display({
        id: "name",
        header: t("sellers.fields.name"),
        cell: ({ row }) => row.original.name,
      }),
      columnHelper.display({
        id: "store_status",
        header: t("sellers.fields.accountStatus"),
        cell: ({ row }) => (
          <SellerStatusBadge status={row.original.store_status || "-"} />
        ),
      }),
      columnHelper.display({
        id: "created_at",
        header: t("sellers.fields.created"),
        cell: ({ row }) => formatCreatedAt(row.original.created_at),
      }),
    ],
    [t, i18n.language]
  );
};
