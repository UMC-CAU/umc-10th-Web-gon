import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { calculateTotals } from '../features/cart/cartSlice';
import { openModal } from '../features/modal/modalSlice';
import type { AppDispatch, RootState } from '../store';
import CartItem from './CartItem';

function CartContainer() {
  const dispatch = useDispatch<AppDispatch>();
  const { cartItems, amount, total } = useSelector((state: RootState) => state.cart);
  const formattedTotal = total.toLocaleString('ko-KR');

  useEffect(() => {
    dispatch(calculateTotals());
  }, [cartItems, dispatch]);

  if (cartItems.length === 0) {
    return (
      <main className="mx-auto w-full max-w-6xl px-5 pb-12 pt-32">
        <section className="flex min-h-[420px] flex-col items-center justify-center text-center">
          <h2 className="text-3xl font-bold text-slate-950">장바구니가 비어 있습니다</h2>
          <p className="mt-3 text-slate-500">담긴 음반이 없습니다.</p>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-12 pt-32">
      <section>
        <div className="bg-white">
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <footer className="mt-8 border-t-2 border-slate-300 pt-6">
          <div className="flex items-center justify-between text-2xl font-bold text-slate-950">
            <span>총 수량</span>
            <span>{amount}개</span>
          </div>
          <div className="mt-3 flex items-center justify-between text-2xl font-bold text-slate-950">
            <span>총 금액</span>
            <span>${formattedTotal}</span>
          </div>
          <button
            type="button"
            onClick={() => dispatch(openModal())}
            className="mx-auto mt-8 block rounded-md border border-rose-500 px-6 py-3 text-base font-bold text-rose-500 transition hover:bg-rose-500 hover:text-white"
          >
            장바구니 비우기
          </button>
        </footer>
      </section>
    </main>
  );
}

export default CartContainer;
