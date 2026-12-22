chrome.runtime.onInstalled.addListener(()=>{chrome.contextMenus.removeAll(()=>chrome.contextMenus.create({id:"knowledgex-explain",title:"Explain with KnowledgeX",contexts:["selection"]}));});
chrome.contextMenus.onClicked.addListener(async(info,tab)=>{if(info.menuItemId!=="knowledgex-explain"||!tab?.id)return;await chrome.storage.local.set({knowledgexTopic:info.selectionText||""});await chrome.sidePanel.open({tabId:tab.id});});
chrome.action.onClicked.addListener(async(tab)=>{if(tab.id)await chrome.sidePanel.open({tabId:tab.id});});
