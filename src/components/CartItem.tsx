import { useDispatch } from 'react-redux';
import type { CartItem as CartItemType } from '../constants/cartItems';
import { decrease, increase, removeItem } from '../features/cart/cartSlice';
import type { AppDispatch } from '../store';

type CartItemProps = {
  item: CartItemType;
};

function CartItem({ item }: CartItemProps) {
  const dispatch = useDispatch<AppDispatch>();

  return (
    <article className="grid grid-cols-[112px_1fr] items-center gap-6 border-b border-slate-200 py-7 last:border-b-0 md:grid-cols-[112px_1fr_164px]">
      <img
        src={item.img}
        alt={`${item.title} 앨범 커버`}
        className="h-24 w-24 rounded-md object-cover"
      />

      <div className="min-w-0">
        <h2 className="truncate text-2xl font-bold text-black md:text-3xl">{item.title}</h2>
        <p className="mt-1 truncate text-xl font-medium text-slate-600 md:text-2xl">
          {item.singer}
        </p>
        <p className="mt-1 text-2xl font-bold text-slate-800 md:text-3xl">${item.price}</p>
        <button
          type="button"
          onClick={() => dispatch(removeItem(item.id))}
          className="mt-2 text-sm font-semibold text-slate-400 transition hover:text-rose-500"
        >
          삭제
        </button>
      </div>

      <div className="col-span-2 ml-[136px] flex w-40 overflow-hidden rounded-md bg-slate-300 text-xl font-bold text-slate-800 md:col-span-1 md:ml-0 md:justify-self-end">
        <button
          type="button"
          aria-label={`${item.title} 수량 감소`}
          onClick={() => dispatch(decrease(item.id))}
          className="flex h-12 w-12 items-center justify-center transition hover:bg-slate-400"
        >
          -
        </button>
        <span className="flex h-12 w-14 items-center justify-center border border-slate-300 bg-white text-slate-950">
          {item.amount}
        </span>
        <button
          type="button"
          aria-label={`${item.title} 수량 증가`}
          onClick={() => dispatch(increase(item.id))}
          className="flex h-12 w-12 items-center justify-center transition hover:bg-slate-400"
        >
          +
        </button>
      </div>
    </article>
  );
}

export default CartItem;
