# BaseAim ROI Studio - User Guide

## 🎯 Overview

BaseAim ROI Studio helps you discover automation opportunities and calculate ROI for implementing AI agents in your business.

## 🚀 Getting Started

1. Open http://localhost:3000 in your browser
2. You'll see the main page with two tabs: **AI Audit** and **ROI Calculator**

## 📋 AI Audit Workflow

### Step 1: Company Basics

Fill out your company information:

**Industry** (Select one)
- Hotels
- Clinics
- Professional Services
- E-commerce
- Other

**Team Size**
- Enter the number of people on your team

**Revenue Range** (Select one)
- <$500k
- $500k–$2M
- $2M–$10M
- >$10M

**Tools Used** (Multi-select)
Click the pill buttons to toggle tools you currently use:
- Google Workspace
- Microsoft 365
- PMS
- CRM
- Excel
- Custom Software
- Other

💡 **Tip:** You can select multiple tools. Active pills turn blue.

Click **"Continue to Step 2"** when done.

---

### Step 2: Workflows & Pain

Help us understand where automation can help:

**Repetitive Tasks**
- Describe the 3 most repetitive tasks your team does weekly
- Example: "Data entry, email responses, report generation"

**Pain Points** (Multi-select)
Click chips to select where things slip through the cracks:
- Leads
- Onboarding
- Reporting
- Billing
- Support
- Other

**Manual Hours Per Week**
- Use the slider to select how many hours are spent on manual admin
- Range: 0–160 hours

**Average Hourly Cost**
- Enter the average hourly cost of staff doing this work
- Example: $35

Click **"Continue to Review"** when done.

---

### Step 3: Review & Run

Review your inputs:

**Company Basics Summary**
- Industry, team size, revenue, tools used

**Workflows & Pain Summary**
- Repetitive tasks
- Pain points
- Manual hours and cost

**Cost Estimate**
You'll see:
- Estimated weekly manual cost
- Estimated annual cost

Click **"Run AI Audit"** to generate automation recommendations.

---

### Audit Results

After the audit runs (takes ~1.5 seconds), you'll see:

**Company Snapshot Card**
- Summary of your business metrics

**Automation Idea Cards** (4 recommendations)

Each card shows:
- **Name**: E.g., "Automated Lead Qualification"
- **Department**: E.g., "Sales & Marketing"
- **Description**: What the automation does
- **Business Case**: Why it's valuable
- **Hours Saved**: Weekly time savings badge
- **Systems Involved**: Which tools are affected
- **Risk Considerations**: Important implementation notes

**Actions**
Click **"Send to ROI Calculator"** on any idea to:
1. Save the idea to the ROI Calculator
2. Automatically switch to the ROI Calculator view

---

## 💰 ROI Calculator Workflow

Switch to the **ROI Calculator** tab to:

1. View ROI metrics for automation ideas
2. Calculate sample ROI with the button

**ROI Metrics Include:**
- Monthly and annual savings
- ROI percentage
- Payback period
- Cost comparison
- Impact matrix visualization

---

## 🎨 Design Features

### Navigation
- **Logo**: Top left corner
- **Tabs**: Switch between AI Audit and ROI Calculator
- **Active Tab**: Highlighted in blue

### Visual Indicators

**Step Progress**
- Left sidebar shows your progress through the audit
- Completed steps: Blue with checkmark
- Current step: Blue with ring
- Future steps: Gray

**Interactive Elements**
- Pill toggles: Click to select/deselect
- Slider: Drag or click on track
- Buttons: Disabled when form is incomplete

**Loading States**
- Spinning animation during processing
- Button text changes during loading

---

## ⌨️ Form Validation

Each step validates before allowing you to continue:

**Step 1 Requirements:**
- Industry selected
- Team size > 0
- Revenue range selected
- At least one tool selected

**Step 2 Requirements:**
- Repetitive tasks filled in
- At least one pain point selected
- Manual hours > 0
- Hourly cost > 0

**Visual Feedback:**
- "Continue" buttons are disabled until all requirements met
- All fields marked as required

---

## 📊 Understanding Results

### Automation Ideas

Each recommendation includes:

**Estimated Hours/Week Badge**
- Shows weekly time savings
- Calculated based on your manual hours input

**Systems Involved Chips**
- Shows which tools are affected
- Based on your selected tools

**Risk Notes**
- Yellow warning box
- Important considerations for implementation

### ROI Metrics

**Monthly/Annual Savings**
- Projected cost reduction
- Displayed in gradient accent cards

**ROI Percentage**
- Return on investment calculation
- Based on implementation cost assumptions

**Payback Period**
- How many months to break even
- Helps with budget planning

**Impact Matrix**
- Visual grid showing impact levels
- Color-coded: Gray (low), Blue (medium/high)
- 6 categories analyzed

---

## 🎯 Tips for Best Results

1. **Be Specific**: In Step 2, provide detailed descriptions of repetitive tasks
2. **Select Multiple Tools**: More accurate system recommendations
3. **Realistic Hours**: Use actual weekly hours for better estimates
4. **Review All Ideas**: Each recommendation targets different departments
5. **Compare Multiple Scenarios**: Run the audit multiple times with different inputs

---

## 🔄 Navigation Tips

**Between Steps:**
- Use "Back" button to return to previous steps
- Use "Continue" to move forward
- Progress is saved as you go

**Between Views:**
- Click tabs to switch between AI Audit and ROI Calculator
- Data persists when switching views
- Automation ideas carry over to ROI Calculator

**Starting Over:**
- Refresh the page to reset all data
- Or manually change inputs in Step 1

---

## 🎨 Color Guide

**Accent Blue/Purple**: Primary actions, active states
**Gray**: Inactive states, helper text
**Green**: Positive metrics (savings)
**Yellow**: Warnings, risk notes
**White**: Cards, form backgrounds

---

## ❓ Troubleshooting

**Can't click "Continue" button?**
- Check that all required fields are filled
- Look for empty dropdowns or inputs

**Audit not running?**
- Make sure you completed all 3 steps
- Check that Step 3 shows your summary

**Results not showing?**
- Wait for the loading animation to finish (~1.5 seconds)
- Results appear below the form

**Page looks broken?**
- Refresh the browser
- Check that JavaScript is enabled

---

## 🚀 Next Actions

After receiving your audit:

1. **Review all 4 automation ideas**
2. **Prioritize by hours saved and risk level**
3. **Send top ideas to ROI Calculator**
4. **Share results with your team**
5. **Plan implementation strategy**

---

## 📱 Mobile Support

The app is fully responsive:
- Desktop: Side-by-side stepper and form
- Mobile: Stacked layout
- All features work on all screen sizes

---

## 🆘 Need Help?

- Check the [RESTRUCTURE_SUMMARY.md](RESTRUCTURE_SUMMARY.md) for technical details
- Review the [FEATURES.md](FEATURES.md) for feature descriptions
- See [README.md](README.md) for setup instructions

---

**Enjoy discovering your automation potential!**
