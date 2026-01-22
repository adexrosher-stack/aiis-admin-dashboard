"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Toaster } from "@/components/ui/sonner";
import { PlusCircle, Save, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface GradeLevel {
  id: string;
  letter: string;
  minScore: number;
  maxScore: number;
  gpa: number;
  description: string;
}

export default function AcademicTab() {
  const [gradeLevels, setGradeLevels] = useState<GradeLevel[]>([
    { id: "GL001", letter: "A+", minScore: 95, maxScore: 100, gpa: 4.0, description: "Exceptional" },
    { id: "GL002", letter: "A", minScore: 90, maxScore: 94.99, gpa: 4.0, description: "Excellent" },
    { id: "GL003", letter: "A-", minScore: 85, maxScore: 89.99, gpa: 3.7, description: "Very Good" },
    { id: "GL004", letter: "B+", minScore: 80, maxScore: 84.99, gpa: 3.3, description: "Good" },
    { id: "GL005", letter: "B", minScore: 75, maxScore: 79.99, gpa: 3.0, description: "Above Average" },
    { id: "GL006", letter: "B-", minScore: 70, maxScore: 74.99, gpa: 2.7, description: "Average" },
    { id: "GL007", letter: "C+", minScore: 65, maxScore: 69.99, gpa: 2.3, description: "Below Average" },
    { id: "GL008", letter: "C", minScore: 60, maxScore: 64.99, gpa: 2.0, description: "Satisfactory" },
    { id: "GL009", letter: "C-", minScore: 55, maxScore: 59.99, gpa: 1.7, description: "Passing" },
    { id: "GL010", letter: "D", minScore: 50, maxScore: 54.99, gpa: 1.0, description: "Poor" },
    { id: "GL011", letter: "F", minScore: 0, maxScore: 49.99, gpa: 0.0, description: "Failing" },
  ]);

  const [newGradeLevel, setNewGradeLevel] = useState<Omit<GradeLevel, "id">>({
    letter: "",
    minScore: 0,
    maxScore: 0,
    gpa: 0,
    description: "",
  });

  const handleNewGradeLevelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewGradeLevel({
      ...newGradeLevel,
      [name]: name === "letter" || name === "description" ? value : Number(value),
    });
  };

  const handleAddGradeLevel = () => {
    if (!newGradeLevel.letter || newGradeLevel.maxScore <= newGradeLevel.minScore) {
      return toast.error("Invalid input. Please check and try again.");
    }

    const overlapping = gradeLevels.some(
      (level) =>
        (newGradeLevel.minScore >= level.minScore &&
          newGradeLevel.minScore <= level.maxScore) ||
        (newGradeLevel.maxScore >= level.minScore &&
          newGradeLevel.maxScore <= level.maxScore)
    );

    if (overlapping) {
      return toast.error("This score range overlaps with an existing grade.");
    }

    const newId = `GL${String(gradeLevels.length + 1).padStart(3, "0")}`;
    setGradeLevels([...gradeLevels, { ...newGradeLevel, id: newId }]);

    setNewGradeLevel({ letter: "", minScore: 0, maxScore: 0, gpa: 0, description: "" });

    toast.success("New grade level added!");
  };

  const handleDeleteGradeLevel = (id: string) => {
    setGradeLevels(gradeLevels.filter((level) => level.id !== id));
    toast.error("Grade level deleted.");
  };

  const handleGradeLevelChange = (
    id: string,
    field: keyof GradeLevel,
    value: string | number
  ) => {
    setGradeLevels(
      gradeLevels.map((level) =>
        level.id === id ? { ...level, [field]: value } : level
      )
    );
  };

  return (
    <div className="space-y-8">
      <Toaster />

      {/* Header */}
      <Card>
        <CardHeader>
          <CardTitle>Grade Levels</CardTitle>
          <CardDescription>
            Customize the grading system used across the school.
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Grade Level Table */}
      <Card>
        <CardHeader>
          <CardTitle>Grade Level Definitions</CardTitle>
          <CardDescription>
            Modify, sort, or remove grade levels as needed.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="max-h-[350px] overflow-y-auto border rounded-md">
            <Table>
              <TableHeader className="bg-muted">
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Letter</TableHead>
                  <TableHead>Min Score</TableHead>
                  <TableHead>Max Score</TableHead>
                  <TableHead>GPA</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {gradeLevels.map((gl) => (
                  <TableRow key={gl.id}>
                    <TableCell>{gl.id}</TableCell>

                    <TableCell>
                      <Input
                        value={gl.letter}
                        onChange={(e) =>
                          handleGradeLevelChange(gl.id, "letter", e.target.value)
                        }
                        className="w-20"
                      />
                    </TableCell>

                    <TableCell>
                      <Input
                        type="number"
                        value={gl.minScore}
                        onChange={(e) =>
                          handleGradeLevelChange(gl.id, "minScore", Number(e.target.value))
                        }
                        className="w-24"
                      />
                    </TableCell>

                    <TableCell>
                      <Input
                        type="number"
                        value={gl.maxScore}
                        onChange={(e) =>
                          handleGradeLevelChange(gl.id, "maxScore", Number(e.target.value))
                        }
                        className="w-24"
                      />
                    </TableCell>

                    <TableCell>
                      <Input
                        type="number"
                        step="0.1"
                        value={gl.gpa}
                        onChange={(e) =>
                          handleGradeLevelChange(gl.id, "gpa", Number(e.target.value))
                        }
                        className="w-20"
                      />
                    </TableCell>

                    <TableCell>
                      <Input
                        value={gl.description}
                        onChange={(e) =>
                          handleGradeLevelChange(gl.id, "description", e.target.value)
                        }
                      />
                    </TableCell>

                    <TableCell>
                      <Button
                        variant="destructive"
                        size="icon"
                        onClick={() => handleDeleteGradeLevel(gl.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Add New Grade Level */}
      <Card>
        <CardHeader>
          <CardTitle>Add New Grade Level</CardTitle>
          <CardDescription>
            Define a new grading range and label.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-6 gap-4">
          <Input
            placeholder="Letter"
            name="letter"
            value={newGradeLevel.letter}
            onChange={handleNewGradeLevelChange}
          />
          <Input
            placeholder="Min Score"
            type="number"
            name="minScore"
            value={newGradeLevel.minScore}
            onChange={handleNewGradeLevelChange}
          />
          <Input
            placeholder="Max Score"
            type="number"
            name="maxScore"
            value={newGradeLevel.maxScore}
            onChange={handleNewGradeLevelChange}
          />
          <Input
            placeholder="GPA"
            type="number"
            step="0.1"
            name="gpa"
            value={newGradeLevel.gpa}
            onChange={handleNewGradeLevelChange}
          />
          <Input
            placeholder="Description"
            name="description"
            value={newGradeLevel.description}
            onChange={handleNewGradeLevelChange}
          />
          <Button className="col-span-6" onClick={handleAddGradeLevel}>
            <PlusCircle className="mr-2 h-4 w-4" /> Add Grade Level
          </Button>
        </CardContent>
      </Card>

      {/* Grade Visualization */}
      <Card>
        <CardHeader>
          <CardTitle>Grade Level Visualization</CardTitle>
          <CardDescription>
            Provides a visual representation of grade ranges.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="flex h-6 w-full rounded overflow-hidden border">
            {gradeLevels.map((gl, idx) => (
              <div
                key={gl.id}
                className="flex items-center justify-center text-xs text-white"
                style={{
                  width: `${(gl.maxScore - gl.minScore) + 1}%`,
                  backgroundColor: `hsl(${idx * 25}, 70%, 50%)`,
                }}
              >
                {gl.letter}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
