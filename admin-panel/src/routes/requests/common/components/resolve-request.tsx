import { useEffect, useState } from "react";

import { Button, Input, Prompt, toast } from "@medusajs/ui";
import { useTranslation } from "react-i18next";

import { useReviewRequest } from "@hooks/api/requests";

type Props = {
  close: () => void;
  onSuccess?: () => void;
  open: boolean;
  id: string;
  accept: boolean;
};

export function ResolveRequestPrompt({
  open,
  id,
  accept,
  close,
  onSuccess,
}: Props) {
  const { t } = useTranslation();
  const [note, setNote] = useState("");
  const { mutateAsync: reviewRequest } = useReviewRequest({});

  useEffect(() => {
    setNote("");
  }, [open, id, accept]);

  const handleReview = async () => {
    try {
      const status = accept ? "accepted" : "rejected";
      await reviewRequest({
        id,
        payload: {
          reviewer_note: note,
          status,
        },
      });
      toast.success(
        t("requests.list.reviewPrompt.success", {
          status: t(`requests.list.reviewPrompt.${status}`),
        })
      );
      onSuccess?.();
    } catch (e: unknown) {
      toast.error(
        t("requests.list.reviewPrompt.error", { message: (e as Error).message })
      );
    } finally {
      close();
    }
  };

  return (
    <Prompt open={open}>
      <Prompt.Content>
        <Prompt.Header>
          <Prompt.Title>
            {accept
              ? t("requests.list.reviewPrompt.acceptTitle")
              : t("requests.list.reviewPrompt.rejectTitle")}
          </Prompt.Title>
          <Prompt.Description>
            {t("requests.list.reviewPrompt.description")}
          </Prompt.Description>
          <Input
            name="note"
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </Prompt.Header>
        <Prompt.Footer>
          <Button variant="secondary" onClick={close}>
            {t("requests.list.reviewPrompt.cancel")}
          </Button>
          <Button onClick={handleReview}>
            {t("requests.list.reviewPrompt.submit")}
          </Button>
        </Prompt.Footer>
      </Prompt.Content>
    </Prompt>
  );
}
