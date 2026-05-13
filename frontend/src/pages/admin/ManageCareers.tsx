import React, { useState, useEffect } from "react";
import { adminApi } from "@/services/api";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import {
  Plus,
  Pencil,
  Trash2,
  Loader2,
} from "lucide-react";

import { toast } from "sonner";

import type { Career } from "@/types";

const ManageCareers: React.FC = () => {
  const [items, setItems] = useState<Career[]>([]);
  const [editing, setEditing] = useState<Career | null>(null);

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    eligibleStreams: "",
    minimumMarks: "",
    requiredSubjects: "",
    entranceExams: "",
    budgetRange: "",
    stateQuotas: "",
    reservationCategories: "",
    streamSwitchAllowed: false,
    alternativeStreams: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi
      .getCareers()
      .then(setItems)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      eligibleStreams: "",
      minimumMarks: "",
      requiredSubjects: "",
      entranceExams: "",
      budgetRange: "",
      stateQuotas: "",
      reservationCategories: "",
      streamSwitchAllowed: false,
      alternativeStreams: "",
    });

    setEditing(null);
    setShowForm(false);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;

    setFormData({
      ...formData,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement).checked
          : value,
    });
  };

  const handleSave = async () => {
    if (!formData.name.trim()) {
      toast.error("Career name is required");
      return;
    }

    const payload = {
      name: formData.name,
      description: formData.description,

      eligibleStreams: formData.eligibleStreams
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),

      minimumMarks: Number(formData.minimumMarks),

      requiredSubjects: formData.requiredSubjects
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),

      entranceExams: formData.entranceExams
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),

      budgetRange: formData.budgetRange,

      stateQuotas: formData.stateQuotas
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),

      reservationCategories:
        formData.reservationCategories
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),

      streamSwitchAllowed:
        formData.streamSwitchAllowed,

      alternativeStreams:
        formData.alternativeStreams
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
    };

    try {
      if (editing) {
        const updated =
          await adminApi.updateCareer(
            editing._id,
            payload
          );

        setItems(
          items.map((i) =>
            i._id === editing._id ? updated : i
          )
        );

        toast.success("Career updated");
      } else {
        const created =
          await adminApi.createCareer(payload);

        setItems([...items, created]);

        toast.success("Career added");
      }

      resetForm();
    } catch {
      toast.error("Failed to save career");
    }
  };

  const handleEdit = (item: Career) => {
    setEditing(item);

    setFormData({
      name: item.name || "",
      description: item.description || "",

      eligibleStreams:
        item.eligibleStreams?.join(", ") || "",

      minimumMarks:
        item.minimumMarks?.toString() || "",

      requiredSubjects:
        item.requiredSubjects?.join(", ") || "",

      entranceExams:
        item.entranceExams?.join(", ") || "",

      budgetRange:
        item.budgetRange || "",

      stateQuotas:
        item.stateQuotas?.join(", ") || "",

      reservationCategories:
        item.reservationCategories?.join(", ") || "",

      streamSwitchAllowed:
        item.streamSwitchAllowed || false,

      alternativeStreams:
        item.alternativeStreams?.join(", ") || "",
    });

    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await adminApi.deleteCareer(id);

      setItems(
        items.filter((i) => i._id !== id)
      );

      toast.success("Career deleted");
    } catch {
      toast.error("Failed to delete");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div>
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-heading text-2xl font-bold">
          Manage Careers
        </h1>

        <Button
          size="sm"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          <Plus className="mr-1 h-3 w-3" />
          Add Career
        </Button>
      </div>

      {/* FORM */}
      {showForm && (
        <div className="rounded-xl border border-border bg-card p-5 mb-6 space-y-4">

          <div>
            <Label>Career Name</Label>
            <Input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Data Scientist"
            />
          </div>

          <div>
            <Label>Description</Label>
            <Textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              placeholder="Career description"
            />
          </div>

          <div>
            <Label>Eligible Streams</Label>
            <Input
              name="eligibleStreams"
              value={formData.eligibleStreams}
              onChange={handleChange}
              placeholder="Science, Commerce"
            />
          </div>

          <div>
            <Label>Minimum Marks</Label>
            <Input
              type="number"
              name="minimumMarks"
              value={formData.minimumMarks}
              onChange={handleChange}
              placeholder="70"
            />
          </div>

          <div>
            <Label>Required Subjects</Label>
            <Input
              name="requiredSubjects"
              value={formData.requiredSubjects}
              onChange={handleChange}
              placeholder="Physics, Mathematics"
            />
          </div>

          <div>
            <Label>Entrance Exams</Label>
            <Input
              name="entranceExams"
              value={formData.entranceExams}
              onChange={handleChange}
              placeholder="JEE, NEET"
            />
          </div>

          <div>
            <Label>Budget Range</Label>

            <select
              name="budgetRange"
              value={formData.budgetRange}
              onChange={handleChange}
              className="w-full border rounded-md p-2 bg-background"
            >
              <option value="">
                Select Budget
              </option>

              <option value="Low">
                Low
              </option>

              <option value="Medium">
                Medium
              </option>

              <option value="High">
                High
              </option>
            </select>
          </div>

          <div>
            <Label>State Quotas</Label>
            <Input
              name="stateQuotas"
              value={formData.stateQuotas}
              onChange={handleChange}
              placeholder="Odisha, West Bengal"
            />
          </div>

          <div>
            <Label>Reservation Categories</Label>
            <Input
              name="reservationCategories"
              value={formData.reservationCategories}
              onChange={handleChange}
              placeholder="General, OBC, SC"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              name="streamSwitchAllowed"
              checked={
                formData.streamSwitchAllowed
              }
              onChange={handleChange}
            />

            <Label>
              Allow Stream Switching
            </Label>
          </div>

          <div>
            <Label>Alternative Streams</Label>

            <Input
              name="alternativeStreams"
              value={
                formData.alternativeStreams
              }
              onChange={handleChange}
              placeholder="Arts, Commerce"
            />
          </div>

          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={handleSave}
            >
              {editing
                ? "Update Career"
                : "Add Career"}
            </Button>

            <Button
              size="sm"
              variant="outline"
              onClick={resetForm}
            >
              Cancel
            </Button>
          </div>
        </div>
      )}

      {/* CAREER LIST */}
      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item._id}
            className="rounded-xl border border-border bg-card p-4"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h2 className="font-semibold text-lg">
                  {item.name}
                </h2>

                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>

                <div className="text-xs text-muted-foreground space-y-1 mt-2">
                  <p>
                    Streams:{" "}
                    {item.eligibleStreams?.join(
                      ", "
                    )}
                  </p>

                  <p>
                    Minimum Marks:{" "}
                    {item.minimumMarks}%
                  </p>

                  <p>
                    Exams:{" "}
                    {item.entranceExams?.join(
                      ", "
                    )}
                  </p>

                  <p>
                    Budget: {item.budgetRange}
                  </p>

                  {item.streamSwitchAllowed && (
                    <p className="text-green-600 font-medium">
                      Stream Switching Allowed
                    </p>
                  )}
                </div>
              </div>

              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() =>
                    handleEdit(item)
                  }
                >
                  <Pencil className="h-4 w-4" />
                </Button>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() =>
                    handleDelete(item._id)
                  }
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageCareers;