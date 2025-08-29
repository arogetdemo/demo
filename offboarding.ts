class PotatoIncOffBoarding {
  constructor() {
    this.processName = "OffBoarding";
    this.status = "Not Started";
    this.employeeName = "";
    this.stakeholders = [];
    this.timeline = {};
    this.tasks = [];
    this.progress = 0;
  }

  // Step 1: Initiation
  initiate(employeeName, stakeholders, offBoardingManager) {
    this.employeeName = employeeName;
    this.stakeholders = stakeholders;
    this.offBoardingManager = offBoardingManager;
    this.status = "Initiated";
    this.progress = 10;
    console.log(
      `OffBoarding process for ${employeeName} initiated. ` +
        `Manager: ${offBoardingManager}, Stakeholders: ${stakeholders.join(
          ", "
        )}`
    );
  }

  // Step 2: Planning
  plan(timeline, tasks) {
    this.timeline = timeline;
    this.tasks = tasks;
    this.status = "Planned";
    this.progress = 30;
    console.log(
      `OffBoarding plan created. ` +
        `Timeline: ${JSON.stringify(timeline)}, Tasks: ${tasks.join(", ")}`
    );
  }

  // Step 3: Execution
  execute() {
    this.status = "In Progress";
    this.progress = 60;
    console.log(`OffBoarding tasks in progress for ${this.employeeName}...`);

    // Simulate task completion
    setTimeout(() => {
      this.progress = 80;
      console.log("OffBoarding tasks completed. Final review in progress...");
    }, 2000);
  }

  // Step 4: Monitoring and Review
  monitor() {
    this.status = "Monitoring";
    this.progress = 90;
    console.log("Reviewing offboarding process and gathering feedback...");

    // Simulate feedback collection
    setTimeout(() => {
      console.log("Feedback collected. All offboarding steps verified.");
    }, 1000);
  }

  // Step 5: Completion and Handover
  complete() {
    this.status = "Completed";
    this.progress = 100;
    console.log(
      `OffBoarding process for ${this.employeeName} completed successfully. ` +
        "All assets returned, access revoked, and final documentation archived."
    );
  }
}

// Example Usage
const offBoardingProcess = new PotatoIncOffBoarding();

// Step 1: Initiation
offBoardingProcess.initiate(
  "Emily Johnson",
  ["HR Manager", "IT Department", "Finance Team"],
  "Sarah Davis"
);

// Step 2: Planning
offBoardingProcess.plan({ start: "2025-08-25", end: "2025-09-15" }, [
  "Collect company assets",
  "Revoke system access",
  "Conduct exit interview",
  "Process final payroll",
  "Archive employee records",
]);

// Step 3: Execution
offBoardingProcess.execute();

// Step 4: Monitoring and Review
setTimeout(() => {
  offBoardingProcess.monitor();
}, 3000);

// Step 5: Completion and Handover
setTimeout(() => {
  offBoardingProcess.complete();
}, 5000);
