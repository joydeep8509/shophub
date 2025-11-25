import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, removeFromCart, updateQuantity } from '../store/cartSlice';
import { selectCartItems, selectCartTotal } from '../store/selectors';

export const useCart = () => {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);

  const add = useCallback((product) => {
    dispatch(addToCart(product));
  }, [dispatch]);

  const remove = useCallback((id) => {
    dispatch(removeFromCart(id));
  }, [dispatch]);

  const update = useCallback((id, quantity) => {
    dispatch(updateQuantity({ id, quantity }));
  }, [dispatch]);

  return { items, total, add, remove, update };
};