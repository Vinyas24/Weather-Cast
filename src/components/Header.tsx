import { CloudSun, History, Waves, Info } from "lucide-react";
import WeatherSearch from "./weather/WeatherSearch";
import ThemeToggle from "./ThemeToggle";
import SettingsDialog from "./SettingsDialog";
import { NavLink } from "./NavLink";

interface HeaderProps {
    onSearch: (query: string) => void;
    title?: string;
    icon?: React.ReactNode;
}

const Header = ({ onSearch, title = "Weather Forecast", icon = <CloudSun className="w-7 h-7 text-primary" /> }: HeaderProps) => {
    return (
        <header className="mb-6 space-y-6 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center justify-center sm:justify-start gap-2">
                    {icon}
                    <h1 className="text-xl font-bold text-foreground">{title}</h1>
                </div>
                <div className="flex items-center justify-center sm:justify-end gap-3">
                    <WeatherSearch onSearch={onSearch} />
                    <ThemeToggle />
                    <SettingsDialog />
                </div>
            </div>

            <nav className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <NavLink
                    to="/"
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full transition-colors hover:bg-foreground/5 text-muted-foreground glass"
                    activeClassName="bg-primary/10 text-primary hover:bg-primary/20"
                >
                    <CloudSun className="w-4 h-4" />
                    <span>Current</span>
                </NavLink>

                <NavLink
                    to="/history"
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full transition-colors hover:bg-foreground/5 text-muted-foreground glass"
                    activeClassName="bg-primary/10 text-primary hover:bg-primary/20"
                >
                    <History className="w-4 h-4" />
                    <span>History</span>
                </NavLink>

                <NavLink
                    to="/marine"
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full transition-colors hover:bg-foreground/5 text-muted-foreground glass"
                    activeClassName="bg-primary/10 text-primary hover:bg-primary/20"
                >
                    <Waves className="w-4 h-4" />
                    <span>Marine</span>
                </NavLink>

                <NavLink
                    to="/about"
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full transition-colors hover:bg-foreground/5 text-muted-foreground glass"
                    activeClassName="bg-primary/10 text-primary hover:bg-primary/20"
                >
                    <Info className="w-4 h-4" />
                    <span>About</span>
                </NavLink>
            </nav>
        </header>
    );
};

export default Header;
