import { useState } from "react";
import {
  feedbackStore,
  useFeedbackModals,
  type StoredModalItem,
} from "../../context/feedback";
import { Button } from "../button";
import { Modal } from "./modal";

const TYPE_TITLE: Record<StoredModalItem["_type"], string> = {
  open: "",
  confirm: "Подтверждение",
  info: "Информация",
  success: "Успех",
  error: "Ошибка",
  warning: "Предупреждение",
};

function StaticModalItem({ item }: { item: StoredModalItem }) {
  const [loading, setLoading] = useState(Boolean(item._confirmLoading));
  const showCancel = item.okCancel === true;
  const defaultTitle = TYPE_TITLE[item._type];
  const title = item.title ?? (defaultTitle || undefined);
  const okText = item.okText ?? "OK";
  const cancelText = item.cancelText ?? "Отменить";

  const close = () => {
    feedbackStore.removeModal(item._modalId);
  };

  const handleOk = async () => {
    if (!item.onOk) {
      close();
      return;
    }
    try {
      const result = item.onOk();
      if (result && typeof (result as Promise<void>).then === "function") {
        setLoading(true);
        feedbackStore.updateModal(item._modalId, { _confirmLoading: true });
        await result;
      }
      close();
    } catch {
      setLoading(false);
      feedbackStore.updateModal(item._modalId, { _confirmLoading: false });
    }
  };

  const handleCancel = () => {
    item.onCancel?.();
    close();
  };

  const okOnlyFooter = (
    <div className="dmc-modal-footer">
      <Button onClick={handleOk} loading={loading}>
        {okText}
      </Button>
    </div>
  );

  return (
    <Modal
      open
      title={title}
      onClose={handleCancel}
      width={item.width}
      maskClosable={item.maskClosable ?? true}
      keyboard={item.keyboard ?? true}
      zIndex={item.zIndex ?? 1000}
      destroyOnClose
      closable
      resize={false}
      draggable={false}
      confirmLoading={loading}
      footer={showCancel ? undefined : okOnlyFooter}
      onSave={showCancel ? handleOk : undefined}
      onCancel={showCancel ? handleCancel : undefined}
      okText={okText}
      cancelText={cancelText}
    >
      {item.content}
    </Modal>
  );
}

/** Рендер очереди static `modal.*` из feedbackStore. */
export function StaticModalHost() {
  const items = useFeedbackModals();
  return (
    <>
      {items.map((item) => (
        <StaticModalItem key={item._modalId} item={item} />
      ))}
    </>
  );
}
