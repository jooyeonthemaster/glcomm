"use client";

import Deck from "@/components/deck/Deck";
import { SLIDES } from "@/components/slides/registry";

export default function Page() {
  return <Deck slides={SLIDES} />;
}
