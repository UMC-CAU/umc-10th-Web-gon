import useStore from '../store/useStore';

function Modal() {
  const { isOpen, clearCart, closeModal } = useStore();

  if (!isOpen) {
    return null;
  }

  const handleConfirm = () => {
    clearCart();
    closeModal();
  };

  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center bg-slate-900/35 px-5 backdrop-blur-sm">
      <section
        aria-modal="true"
        role="dialog"
        aria-labelledby="clear-cart-modal-title"
        className="w-full max-w-sm rounded-xl bg-white px-9 py-10 text-center shadow-2xl"
      >
        <h2 id="clear-cart-modal-title" className="text-2xl font-bold text-slate-950">
          정말 삭제하시겠습니까?
        </h2>
        <div className="mt-8 flex justify-center gap-6">
          <button
            type="button"
            onClick={closeModal}
            className="rounded-md bg-slate-200 px-7 py-4 text-xl font-semibold text-slate-700 transition hover:bg-slate-300"
          >
            아니요
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            className="rounded-md bg-red-500 px-7 py-4 text-xl font-semibold text-white transition hover:bg-red-600"
          >
            네
          </button>
        </div>
      </section>
    </div>
  );
}

export default Modal;
