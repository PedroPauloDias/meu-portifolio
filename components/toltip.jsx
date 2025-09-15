"use client"
import { Tooltip, Button } from "@heroui/react";

export default function CustomTooltip({ content, children }) {
  return (
    <Tooltip content={content} showArrow={true} placement="right" radius="md" >
      <Button
        radius="full"
        variant="light"
        color="secondary"
      >
        {children}
      </Button>
    </Tooltip>
  );
}
