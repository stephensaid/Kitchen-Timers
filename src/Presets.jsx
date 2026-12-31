import { useState } from 'react';
import { Box, Button, IconButton, Paper, TextField, Typography } from '@mui/material';
import DragIcon from '@mui/icons-material/DragHandle';
import EditIcon from '@mui/icons-material/EditOutlined';
import DeleteIcon from '@mui/icons-material/DeleteOutlined';
import CloseIcon from '@mui/icons-material/Close';
import { DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, arrayMove, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import Sheet from './Sheet.jsx';
import Swatches from './Swatches.jsx';
import TimeStepper from './TimeStepper.jsx';
import { COLORS, newId } from './storage.js';
import { MIN, duration } from './time.js';

function PresetCard({ preset, onEdit, onDelete }) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({ id: preset.id });
  return (
    <Paper ref={setNodeRef} data-testid="preset" elevation={isDragging ? 6 : 1}
      style={{ transform: transform ? `translateY(${transform.y}px)` : undefined, transition }}
      sx={{ height: 60, flex: 'none', display: 'flex', alignItems: 'center', overflow: 'hidden', borderRadius: '10px', position: 'relative', zIndex: isDragging ? 1 : 0 }}>
      <Box sx={{ width: 7, alignSelf: 'stretch', flex: 'none', bgcolor: preset.color }} />
      <IconButton ref={setActivatorNodeRef} {...attributes} {...listeners} aria-label={`Move ${preset.name}`} sx={{ width: 48, height: 56, touchAction: 'none', cursor: 'grab' }}><DragIcon /></IconButton>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <Typography noWrap sx={{ fontSize: 16, fontWeight: 500, lineHeight: '20px' }}>{preset.name}</Typography>
        <Typography sx={{ fontSize: 13, lineHeight: '17px', color: 'text.secondary' }}>{duration(preset.durationMs)}</Typography>
      </Box>
      <IconButton aria-label={`Edit ${preset.name}`} onClick={onEdit} sx={{ width: 48, height: 56 }}><EditIcon /></IconButton>
      <IconButton aria-label={`Delete ${preset.name}`} onClick={onDelete} sx={{ width: 48, height: 56 }}><DeleteIcon /></IconButton>
    </Paper>
  );
}

function PresetForm({ preset, nextColor, onSave, onClose }) {
  const [name, setName] = useState(preset?.name ?? '');
  const [color, setColor] = useState(preset?.color ?? nextColor);
  const [minutes, setMinutes] = useState(preset ? Math.round(preset.durationMs / MIN) : 10);
  const save = (e) => {
    e.preventDefault();
    if (minutes) onSave({ name: name.trim() || duration(minutes * MIN), color, durationMs: minutes * MIN });
  };
  return (
    <Box component="form" onSubmit={save} sx={{ display: 'flex', flexDirection: 'column', gap: 2, overflowY: 'auto', mx: -2.5, px: 2.5 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography component="h2" sx={{ fontSize: 22, fontWeight: 500 }}>{preset ? 'Edit timer' : 'New timer'}</Typography>
        <IconButton aria-label="Close" onClick={onClose} sx={{ width: 48, height: 48, mr: -1, color: 'text.primary' }}><CloseIcon /></IconButton>
      </Box>
      <TextField label="Name" value={name} onChange={(e) => setName(e.target.value)} autoComplete="off" slotProps={{ htmlInput: { maxLength: 40, enterKeyHint: 'done' } }} />
      <TimeStepper minutes={minutes} setMinutes={setMinutes} />
      <Swatches colors={COLORS} value={color} onChange={setColor} label="Colour" />
      <Button type="submit" variant="contained" disableElevation disabled={!minutes} sx={{ height: 54, borderRadius: '27px', fontSize: 18, flex: 'none' }}>Save</Button>
    </Box>
  );
}

export default function Presets({ presets, setPresets, route, open, close, offerUndo }) {
  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));
  const editing = route.split('/')[1];
  const preset = presets.find((p) => p.id === editing);

  const drop = ({ active, over }) => {
    if (!over || active.id === over.id) return;
    setPresets((all) => arrayMove(all, all.findIndex((p) => p.id === active.id), all.findIndex((p) => p.id === over.id)));
  };
  const remove = (p) => {
    const index = presets.indexOf(p);
    setPresets((all) => all.filter((x) => x.id !== p.id));
    offerUndo(`${p.name} deleted`, () => setPresets((all) => all.toSpliced(index, 0, p)));
  };
  const save = (values) => {
    setPresets((all) => (preset ? all.map((p) => (p.id === preset.id ? { ...p, ...values } : p)) : [...all, { id: newId(), ...values }]));
    close();
  };

  return (
    <>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={drop}>
        <SortableContext items={presets} strategy={verticalListSortingStrategy}>
          {presets.map((p) => <PresetCard key={p.id} preset={p} onEdit={() => open(`presets/${p.id}`)} onDelete={() => remove(p)} />)}
        </SortableContext>
      </DndContext>
      {!presets.length && <Typography color="text.secondary" sx={{ m: 'auto' }}>No saved timers. Tap + to add one.</Typography>}
      <Sheet open={!!editing} onClose={close} label="Saved timer">
        <PresetForm preset={preset} nextColor={COLORS[presets.length % COLORS.length][1]} onSave={save} onClose={close} />
      </Sheet>
    </>
  );
}
