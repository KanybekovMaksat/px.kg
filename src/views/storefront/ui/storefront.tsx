"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getShop, type Shop } from "@/entities/shop";
import { getStorefront, type StorefrontData } from "@/entities/product";
import { Spinner } from "@/shared/ui/misc";
import { RetailStorefront } from "./retail-storefront";
import { ServiceStorefront } from "./service-storefront";
import { ExpertStorefront } from "./expert-storefront";

type State =
  | { kind: "loading" }
  | { kind: "ready"; data: StorefrontData }
  | { kind: "mock"; shop: Shop }
  | { kind: "notfound" };

/**
 * Loads a shop by subdomain username from the backend and dispatches to the
 * right storefront layout. Falls back to the demo mock shops (aigul, tokshop…)
 * when the backend has no such shop yet.
 */
export function Storefront({ slug }: { slug: string }) {
  const [state, setState] = useState<State>({ kind: "loading" });

  useEffect(() => {
    let alive = true;
    setState({ kind: "loading" });
    getStorefront(slug)
      .then((data) => alive && setState({ kind: "ready", data }))
      .catch(() => {
        const mock = getShop(slug);
        if (alive) setState(mock ? { kind: "mock", shop: mock } : { kind: "notfound" });
      });
    return () => {
      alive = false;
    };
  }, [slug]);

  if (state.kind === "loading") {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  if (state.kind === "notfound") {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-8 text-center">
        <div className="mb-4 grid h-16 w-16 place-items-center rounded-[20px] bg-line-soft text-2xl text-ink-400">
          ✳
        </div>
        <div className="text-lg font-bold">Витрина не найдена</div>
        <div className="mt-2 text-[15px] leading-snug text-ink-500">
          Возможно, адрес ещё не занят или магазин снят с публикации.
        </div>
        <Link
          href="https://px.kg"
          className="mt-5 inline-flex rounded-pill bg-brand px-5 py-3 text-[15px] font-semibold text-white"
        >
          На px.kg
        </Link>
      </div>
    );
  }

  if (state.kind === "mock") {
    return <MockDispatch shop={state.shop} />;
  }

  const { shop, items, categories } = state.data;
  switch (shop.vertical) {
    case "services":
      return <ServiceStorefront shop={shop} />;
    case "expert":
      return <ExpertStorefront shop={shop} />;
    default:
      return <RetailStorefront shop={shop} items={items} categories={categories} />;
  }
}

/** Demo shops still render from mock data (retail uses built-in mock fallback). */
function MockDispatch({ shop }: { shop: Shop }) {
  switch (shop.vertical) {
    case "services":
      return <ServiceStorefront shop={shop} />;
    case "expert":
      return <ExpertStorefront shop={shop} />;
    default:
      return <RetailStorefront shop={shop} />;
  }
}
