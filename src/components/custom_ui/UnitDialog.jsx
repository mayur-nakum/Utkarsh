import { DialogDescription, DialogTitle } from "../ui/dialog";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader } from "../ui/dialog";
import { Button } from "../ui/button";
import { lectureSchema } from "./LectureDialog";
import z from "zod";
import { Input } from "../ui/input";
import { useState } from "react";

export const unitSchema = z.object({
  unitId: z.string(),
  name: z.string().min(1, "Unit name is required"),
  lectures: z.array(lectureSchema).min(1, "Add at least one lecture"),
});

export default function UnitDialog({ open, updateOpen, saveUnit, setOpenAccordion }) {
  const [unitName, setUnitName] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    const name = unitName.trim()
    if (!name) return

    const unitId = crypto.randomUUID() + 'unit';
    saveUnit({ unitId, name, lectures: [] });
    setUnitName("");
    setOpenAccordion([String(unitId)]);
    updateOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={updateOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Unit</DialogTitle>
          <DialogDescription>Enter a name for the new unit.</DialogDescription>
        </DialogHeader>

        <form id="unitForm" onSubmit={handleSubmit}>
          <Input
            autoFocus
            value={unitName}
            onChange={e => setUnitName(e.target.value)}
            placeholder="e.g. Getting Started"
          />
        </form>

        <DialogFooter>
          <DialogClose render={<Button variant="secondary">close</Button>} />
          <Button type="submit" form="unitForm" disabled={!unitName.trim()}>Add Unit</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
