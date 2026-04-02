import type { Plugin } from "@opencode-ai/plugin";

const MyPlugin:Plugin = async ({ client, directory, $ }) => {
  return {
    event: async(event)=>{
      if (event.event.type === "session.created"){
        client.tui.showToast({body:{message:"hi from my plugin",variant:"info"}})
      }
    }
  }
}

export default MyPlugin
