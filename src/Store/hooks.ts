import { useDispatch, useSelector, type TypedUseSelectorHook } from 'react-redux';
import type {AppDispatch,RootState} from '../Store/Store'


// hook برای dispatch
export const useCartDispatch = () => useDispatch<AppDispatch>();

// hook برای selector
export const useCartSelector: TypedUseSelectorHook<RootState> = useSelector;
