"use client";

import { useEffect, useState } from "react";

function formatTimeLeft(seconds: number) {
  const d = Math.floor(seconds / (3600 * 24));
  const h = Math.floor((seconds % (3600 * 24)) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;

  return `${d}д ${h}ч ${m}м ${s}с`;
}

export default function Countdown({ target }: { target: number }) {
  const [timeLeft, setTimeLeft] = useState<number | null>(null);

  useEffect(() => {
    setTimeLeft(target - Date.now());

    const interval = setInterval(() => {
      setTimeLeft(target - Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, [target]);

  if (timeLeft === null) return null; 
  if (timeLeft <= 0) return <span>Уже вышло</span>;

  return <span>{formatTimeLeft(Math.floor(timeLeft / 1000))}</span>;
}