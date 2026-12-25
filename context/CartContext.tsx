// 브라우저에서 움직이는 컴포넌트라는 표시
"use client";

// 장바구니 상태. 결제 전까지는 브라우저(localStorage)에만 둔다.
// layout.tsx에서 <CartProvider>로 감싸면, 안쪽 어느 컴포넌트든 useCart()로 꺼내 쓸 수 있다. (Props 방식은 한 단계 씩 계속 내려줘야함)
import { createContext, useContext, useEffect, useState } from "react";
import { makeCartKey } from "@/lib/nutrition";
import type { CartItem } from "@/lib/types";

// localStorage에 저장할 이름
const CART_KEY = "fm-cart";

// Context로 내려보낼 값의 모양
type CartValue = {
  // 저장된 값을 다 꺼냈는지
  ready: boolean;
  // 담은 줄들
  cart: CartItem[];
  // 담긴 총 개수
  cartCount: number;
  // 담기, 수량 바꾸기, 삭제, 비우기 함수
  addToCart: (menuId: string, optionNames: string[], quantity: number) => void;
  changeQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
};

// 처음값을 null로 두고, useCart()에서 Provider 밖에서 쓰면 바로 알려준다.
const CartContext = createContext<CartValue | null>(null);

// 장바구니 값을 안쪽 컴포넌트에 내려보내는 부품
export function CartProvider({ children }: { children: React.ReactNode }) {
  // 담을 줄 목록
  const [cart, setCart] = useState<CartItem[]>([]);

  // localStorage 를 다 꺼냈는지. 다 꺼내기 전에는 저장하지 않는다.
  const [ready, setReady] = useState(false);

  // 처음 한 번: 저장된 장바구니를 꺼낸다.
  // localStorage는 브라우저에만 있어서, 서버가 그린 화면이 뜬 뒤(useEffect) 읽는다.
  useEffect(() => {
    // 저장된 값이 없으면 null
    const saved = localStorage.getItem(CART_KEY);
    // 바깥 저장소 값을 처음 한 번 옮겨 오는 것이라 lint 규칙 하나를 이 줄만 골라서 쓴다.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCart(saved ? JSON.parse(saved) : []);
    // 다 꺼냈다고 표시한다.
    setReady(true);
  }, []);

  // 장바구니가 바뀔 때마다 저장한다. ready 전에 저장하면 빈 배열로 덮어쓰니 막는다.
  useEffect(() => {
    if (ready) {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    }
  }, [ready, cart]);

  // 장바구니에 담긴 총 개수
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // 장바구니에 담는다
  function addToCart(menuId: string, optionNames: string[], quantity: number) {
    // 메뉴와 옵션 조합으로 key를 만든다
    const key = makeCartKey(menuId, optionNames);
    setCart((prev) => {
      // 같은 key가 이미 있는지
      const exists = prev.some((item) => item.key === key);
      // 같은 메뉴 + 같은 옵션이면 수량만 늘린다.
      if (exists) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      // 처음 담는 조합이면 새 줄을 붙인다.
      return [...prev, { key, menuId, optionNames, quantity }];
    });
  }

  // 수량을 바꾼다.
  function changeQuantity(key: string, quantity: number) {
    // 1 보다 작아지면 그 줄을 지운다.
    if (quantity < 1) {
      removeFromCart(key);
      return;
    }
    // key가 같은 줄의 수량만 바꾼다.
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity } : item)),
    );
  }

  // key가 같은 줄만 빼고 남긴다.
  function removeFromCart(key: string) {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }

  // 장바구니를 모두 비운다. (주문이 끝났을 때)
  function clearCart() {
    setCart([]);
  }

  // 안쪽 컴포넌트에 내려보낼 값과 함수
  const value: CartValue = {
    ready,
    cart,
    cartCount,
    addToCart,
    changeQuantity,
    removeFromCart,
    clearCart,
  };

  // children 안의 모든 컴포넌트가 value를 쓸 수 있다.
  return <CartContext value={value}>{children}</CartContext>;
}

// 안쪽 컴포넌트에서 부르는 커스텀 Hook
export function useCart(): CartValue {
  // 가장 가까운 Provider가 내려보낸 값
  const value = useContext(CartContext);
  // Provider로 감싸지 않았으면 바로 오류로 알려준다.
  if (!value) {
    throw new Error("useCart는 <CartProvider> 안에서만 쓸 수 있습니다.");
  }
  return value;
}
