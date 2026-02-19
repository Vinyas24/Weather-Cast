import React from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Settings } from "lucide-react";
import { useUnits, TempUnit, WindUnit, PressureUnit, DistanceUnit } from "@/hooks/use-units";

const SettingsDialog = () => {
    const { units, setUnits } = useUnits();

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                    <Settings className="h-5 w-5" />
                    <span className="sr-only">Settings</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] glass-strong border-none">
                <DialogHeader>
                    <DialogTitle>Weather Settings</DialogTitle>
                </DialogHeader>
                <div className="grid gap-6 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="temp" className="text-right">
                            Temperature
                        </Label>
                        <Select
                            value={units.temp}
                            onValueChange={(value: TempUnit) => setUnits({ temp: value })}
                        >
                            <SelectTrigger className="col-span-3 glass border-none">
                                <SelectValue placeholder="Select unit" />
                            </SelectTrigger>
                            <SelectContent className="glass-strong border-none">
                                <SelectItem value="C">Celsius (°C)</SelectItem>
                                <SelectItem value="F">Fahrenheit (°F)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="wind" className="text-right">
                            Wind Speed
                        </Label>
                        <Select
                            value={units.wind}
                            onValueChange={(value: WindUnit) => setUnits({ wind: value })}
                        >
                            <SelectTrigger className="col-span-3 glass border-none">
                                <SelectValue placeholder="Select unit" />
                            </SelectTrigger>
                            <SelectContent className="glass-strong border-none">
                                <SelectItem value="kmh">km/h</SelectItem>
                                <SelectItem value="mph">mph</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="pressure" className="text-right">
                            Pressure
                        </Label>
                        <Select
                            value={units.pressure}
                            onValueChange={(value: PressureUnit) => setUnits({ pressure: value })}
                        >
                            <SelectTrigger className="col-span-3 glass border-none">
                                <SelectValue placeholder="Select unit" />
                            </SelectTrigger>
                            <SelectContent className="glass-strong border-none">
                                <SelectItem value="mb">Millibars (mb)</SelectItem>
                                <SelectItem value="in">Inches (in)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="distance" className="text-right">
                            Distance
                        </Label>
                        <Select
                            value={units.distance}
                            onValueChange={(value: DistanceUnit) => setUnits({ distance: value })}
                        >
                            <SelectTrigger className="col-span-3 glass border-none">
                                <SelectValue placeholder="Select unit" />
                            </SelectTrigger>
                            <SelectContent className="glass-strong border-none">
                                <SelectItem value="km">Kilometers (km)</SelectItem>
                                <SelectItem value="mi">Miles (mi)</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default SettingsDialog;
