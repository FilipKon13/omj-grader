# omj-grader

A helper script/macro for OMJ (Olimpiada Matematyczna Juniorów) graders to support the grading process.

## Setup

Prerequisites: This workflow is tested on Google Chrome running on Linux. It should work on other OSes, but Chrome is essential.

1. **Prepare a Local Folder:** Create an empty folder on your computer to store the override files (the location does not matter).

2. **Prepare the Browser:** Open the grading website and navigate to a specific student's grading page. You should see the grade input, comment field, save button, and search bar.

3. **Enable Overrides:**

- Press F12 to open Chrome DevTools.

- Navigate to the **Sources** tab.

- Select **Overrides** in the left-hand pane (you may need to click **>>** if it is hidden).

- Click **+ Select folder for overrides** and select the empty folder you created in Step 1.

- Allow Chrome to access this folder if prompted.

4. Locate the Target Script:

- Open the **Network** tab in DevTools.

- Press F5 to refresh the page.

- In the filter box, type `.js`. Look for a file named something like `user-***.js`.

- Right-click this file and select **Override content**.

5. **Inject the Code:**

- You should now see the contents of the file in the Sources tab.

- Scroll to the very bottom and add a few empty lines.

- Copy the content of the `script.js` file from this repository and paste it at the end.

- Press Ctrl+S to save. A purple dot should appear on the file icon, indicating it is legally overridden.

6. **Verify:** Refresh the page (F5). Your cursor should automatically focus on the grade field.

## Usage

### Templates

There are several field templates already in place to speed up grading.

- Press 0: Auto-populates the comment with 0.B.

- Press 3: Auto-populates the comment with 3.R.

These can be customized or removed within the script.

### Standard Workflow
If you are not using templates, the workflow is:

Input Grade -> Tab -> Input Comment -> Tab -> (Auto-save triggers and focus moves to search bar) -> Type next name

These workflows covers approximately 90% of solutions. For cases requiring different grades or comments, you can still use the mouse interface normally.

## Limitations & Known Issues
This tool is provided on a "best-effort" basis. It is not robust and may stop working if the grading website's backend changes.

### Common Glitches:

- The grade field may fail to auto-focus.

- Pressing Tab may not correctly focus the comment field.

- Clicks may occasionally fail to register.

The script works best when the search result is unique. It fails if the intended student is not the first result.

### Troubleshooting

A green outline on the grade and comment fields usually indicates a successful save. If you encounter unusual behavior, it is best to search for the student again to confirm that the grade was saved correctly.
