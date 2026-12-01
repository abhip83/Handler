"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { DashboardErrorState } from "@/components/dashboard/dashboard-error-state";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { KpiCardGrid } from "@/components/dashboard/kpi-card";
import { PriorityTasks } from "@/components/dashboard/priority-tasks";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { WorkflowOverview } from "@/components/dashboard/workflow-overview";
import {
  buildKpiMetrics,
  buildPriorityTasks,
  buildRecentActivity,
  buildWorkflowStages,
  getDashboardData,
} from "@/lib/dashboard/data";
import type { DashboardData } from "@/types/dashboard";

export function DashboardContainer() {
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshDashboard = useCallback(async () => {
    setIsLoading(true);
    const data = await getDashboardData();
    setDashboardData(data);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    let isMounted = true;

    void getDashboardData().then((data) => {
      if (!isMounted) {
        return;
      }

      setDashboardData(data);
      setIsLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const errors = useMemo(() => dashboardData?.errors ?? {}, [dashboardData]);
  const errorMessages = useMemo(
    () =>
      [
        errors.emails ? `Emails: ${errors.emails}` : null,
        errors.workflows ? `Workflows: ${errors.workflows}` : null,
        errors.tasks ? `Tasks: ${errors.tasks}` : null,
        errors.auditLogs ? `Audit Logs: ${errors.auditLogs}` : null,
      ].filter((message): message is string => Boolean(message)),
    [errors],
  );

  const kpiMetrics = buildKpiMetrics(
    dashboardData?.emails ?? null,
    dashboardData?.workflows ?? null,
    dashboardData?.tasks ?? null,
    errors,
    isLoading,
  );

  const workflowStages = buildWorkflowStages(
    dashboardData?.workflows ?? null,
    Boolean(errors.workflows),
    isLoading,
  );

  const priorityTasks = buildPriorityTasks(dashboardData?.tasks ?? null);
  const recentActivity = buildRecentActivity(dashboardData?.auditLogs ?? null);

  return (
    <div className="space-y-6">
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <DashboardHeader
          onRefresh={refreshDashboard}
          isRefreshing={isLoading}
        />
      </div>

      <DashboardErrorState errors={errorMessages} onRefresh={refreshDashboard} />

      <KpiCardGrid metrics={kpiMetrics} />

      <WorkflowOverview
        stages={workflowStages}
        error={errors.workflows ?? null}
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <PriorityTasks
          tasks={priorityTasks}
          isLoading={isLoading}
          error={errors.tasks ?? null}
        />
        <RecentActivity
          events={recentActivity}
          isLoading={isLoading}
          error={errors.auditLogs ?? null}
        />
      </div>

      <QuickActions />
    </div>
  );
}
