import React, { useMemo, useState } from "react";
import { View, Text, Button } from "react-native";
import { seedOneJob, setJobStatus } from "@/src/services/jobStore";
import { JobStatus } from "@/src/types/job";
import { getNextAction } from "@/src/utils/getNextAction";

const nextStatusMap: Partial<Record<JobStatus, JobStatus>> = {
  posted: "payment_held",
  payment_held: "in_progress",
  in_progress: "submitted_for_approval",
  submitted_for_approval: "completed",
  // disputed: "completed", // later: only after dispute resolution
};

function getNextStatus(current: JobStatus): JobStatus | null {
  return nextStatusMap[current] ?? null;
}

export default function MyHelpScreen() {
  const initialJob = useMemo(() => seedOneJob(), []);
  const [job, setJob] = useState(initialJob);

  const next = getNextStatus(job.status);

  const canDispute = job.status === "submitted_for_approval";
  const canResolveDispute = job.status === "disputed";

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#fff",
        padding: 24,
        gap: 12,
      }}
    >
      <Text style={{ fontSize: 18, fontWeight: "600" }}>My Help</Text>

      <Text>Job ID: {job.id}</Text>
      <Text style={{ fontWeight: "700" }}>Status: {job.status}</Text>

      <Button
        title={next ? getNextAction(job, "requester") : "No further steps"}
        onPress={() => {
          if (!next) return;
          const updated = setJobStatus(job.id, next);
          if (updated) setJob(updated);
        }}
        disabled={!next}
      />

      {canDispute && (
        <Button
          title="Dispute work"
          onPress={() => {
            const updated = setJobStatus(job.id, "disputed");
            if (updated) setJob(updated);
          }}
        />
      )}
      {canResolveDispute && (
  <Button
    title="Resolve dispute (complete)"
    onPress={() => {
      const updated = setJobStatus(job.id, "completed");
      if (updated) setJob(updated);
    }}
  />
)}

    </View>
  );
}
