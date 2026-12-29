import { StatusCell } from "@components/table/table-cells/common/status-cell";
import { useTranslation } from "react-i18next";

export const SellerStatusBadge = ({ status }: { status: string }) => {
  const { t } = useTranslation();
  const label = t(`sellers.statuses.${status.toLowerCase()}`, status);

  switch (status) {
    case "INACTIVE":
      return <StatusCell color="orange">{label}</StatusCell>;
    case "ACTIVE":
      return <StatusCell color="green">{label}</StatusCell>;
    case "SUSPENDED":
      return <StatusCell color="red">{label}</StatusCell>;
    default:
      return <StatusCell color="grey">{label}</StatusCell>;
  }
};
