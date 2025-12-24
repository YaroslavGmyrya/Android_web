"use client";

import My_footer from "../components/footer";
import My_map from "../components/map";
import My_header from "../components/header";
import React, { useMemo, useState } from "react";
import useWebSocket, { ReadyState } from "react-use-websocket";
import type {AndroidData} from "../types/AndroidData"


export default function Home() {
  const [messageHistory, setMessageHistory] = useState<AndroidData[]>([]);

  useWebSocket("ws://localhost:3600", {

    onMessage: (event) => {setMessageHistory((prev) => [...prev, JSON.parse(event.data) as AndroidData]);},
    shouldReconnect: () => true,

  });

  const last = useMemo(
    () => messageHistory[messageHistory.length - 1],
    [messageHistory]

  );

  return (
    <div className="flex flex-col h-screen bg-[url('/bg_main.png')] bg-cover justify-center">
      <My_header/>

      <div className="flex flex-20 justify-center items-center rounded-lg">
        <My_map android_info={last} />
      </div>

      <My_footer />
    </div>
  );
}
