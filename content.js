console.log("Content script loaded");
 
function findComposeToolbar() {
   const selectors = [
  '.btC',
  '.aDh',
  '.gU.Up',
  '.AD [role="toolbar"]',
  '[role="toolbar"]'
];


   for(const selector of selectors) {
       const toolbar = document.querySelector(selector);
       if(toolbar) return toolbar; 
   }
       return null; 
}

function getEmailContent() {
    const selectors = ['.h7'
      ,'.a3s.aiL'
      ,'gmail_quote'
      ,'[role = "presentation"]'
    ];

    for(const selector of selectors) {
      const content = document.querySelector(selector);
      if(content) return content.innerText.trim();
    }
      return '';
}
    
function createAIButton() {
    const button = document.createElement('div');
    button.className = 'ai-reply-button T-I J-J5-Ji aoO v7 T-I-atl L3';
    button.style.marginRight = '8px';
    button.style.borderRadius = '18px';
    button.innerHTML = 'AI Reply';
    button.setAttribute('role', 'button');
    button.setAttribute('data-tooltip', 'Generate AI Reply');

    return button;
}

function injectButton() {
    // Check if button already exists
    const existingButton = 
    document.querySelector('.ai-reply-button');
    if (existingButton) {
        existingButton.remove();
    }
    // Find the toolbar in the compose window
    const toolbar = findComposeToolbar();
    if (!toolbar) {
        console.log("Toolbar not found");
        return;
    } 
    console.log("Toolbar found:");
    const button = createAIButton();
    button.classList.add('ai-reply-button');

    button.addEventListener('click', async() => {
        try{
          button.innerHTML = 'Generating...';
          button.disabled = true;
          const emailContent = getEmailContent();

          const response = await fetch('http://localhost:8081/api/email/generate', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({ emailContent:emailContent ,
              tone: "Professional",
            })
          });
          if(!response.ok){
            throw new Error("API request Failed")
          }
          const generatedData = await response.text();
          const composeBox = document.querySelector('[role="textbox"][g_editable="true"]');
          if(composeBox) {
            composeBox.focus();
            composeBox.innerText = generatedData;
           
          }
        }
        catch(error){
          console.log("error",error);
          button.innerHTML ='AI Reply';
          button.disabled =false;
          
        }
    });

    toolbar.insertBefore(button, toolbar.firstChild);
  }

const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      const addedNodes = Array.from(mutation.addedNodes);
      const hasComposeWindow = addedNodes.some(node =>
        node.nodeType === Node.ELEMENT_NODE &&
        (node.matches('.aDh, .btC,.AD, .aoI,[role = "dialog"]') 
        || node.querySelector('.aDh, .btC,.AD, .aoI,[role = "dialog"]'))
      );
      
      if(hasComposeWindow) {
        console.log("Compose window detected");
        setTimeout(injectButton, 500);
      }
    }
  });


  observer.observe(document.body,
     { childList: true, subtree: true });