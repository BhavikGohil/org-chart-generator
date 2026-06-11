"use client";

import { useEffect } from "react";
import { useReactFlow } from "reactflow";

interface Props {
  searchTerm: string;
}

export default function SearchHighlighter({
  searchTerm,
}: Props) {
  const reactFlow = useReactFlow();

  useEffect(() => {
    if (!searchTerm) return;

    const node = reactFlow
      .getNodes()
      .find((node) =>
        String(node.data.name)
          .toLowerCase()
          .includes(
            searchTerm.toLowerCase(),
          ),
      );

    if (!node) return;

    reactFlow.setCenter(
      node.position.x,
      node.position.y,
      {
        zoom: 1.5,
        duration: 800,
      },
    );
  }, [searchTerm, reactFlow]);

  return null;
}