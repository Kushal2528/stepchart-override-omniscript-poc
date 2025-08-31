# 🚫 Step Restriction in OmniScript Progress Bar

## 🎯 Use Case  
Restrict user from going back to any step from the Progress Bar if they are on the **last step** of the OmniScript.  

---

## 🛠️ Solution  
Override the **StepChart OmniScript element** to manipulate the `handleStepClick()` event.  
This prevents the user from navigating back once they’ve reached the final step.  

---

## 🚀 How to use?

1. **Clone** this repository in VSCode.  

2. **Remove these items – they are just for fun 😜**  
   - Comment `StopSign` import from `stepChartItemsOverride.js`  
   - Remove `stopSign` image and `fun-message` CSS class from the `<div>` under `stepChartItemsOverride.html`  
   - Edit the **restriction message** to whatever you want to show the user  
   - Remove the CSS starting with `.fun-modal .modal-content` from `stepChartItemsOverride.css`  

3. **Deploy** both components:  
   - `stepChartItemsOverride`  
   - `stepChartItems`  

4. Go to **OmniScript Setup** → **Element Type to LWC Mapping**  
   - Select **Element Type** as `StepChart`  
   - Select **Lightning Web Component** as `stepChartOverride`  

5. ✅ **Preview and verify** that the restriction is applied.  

---

## 📸 Demo (with fun add-ons)
![Demo gif](https://github.com/user-attachments/assets/91429579-52e7-4944-9279-e00d0ac5c284)

