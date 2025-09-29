"use client";
import React from 'react'
import {
  LiveblocksProvider,
  RoomProvider,
  ClientSideSuspense,
} from "@liveblocks/react/suspense";
function Provider({children}:{children:React.ReactNode}) {
  return (
    <LiveblocksProvider publicApiKey={"pk_dev_3a9na4lpq2Ejh6GIUCrS-xs64xVQCtff9sQFjIAc_4Uu2axDM7jnC9GBttIQQDL_"}>
      <RoomProvider id="my-room">
        <ClientSideSuspense fallback={<div>Loading…</div>}>
          {children}
        </ClientSideSuspense>
      </RoomProvider>
    </LiveblocksProvider>
  )
}

export default Provider
