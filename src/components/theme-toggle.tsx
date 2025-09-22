
"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import './theme-toggle.css';

export default function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const [isMounted, setIsMounted] = React.useState(false);

    React.useEffect(() => {
        setIsMounted(true);
    }, []);

    const handleToggle = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };
    
    if (!isMounted) {
        return null;
    }

    return (
        <>
            <input id="switch" type="checkbox" checked={theme === 'dark'} onChange={handleToggle} />
            <div className="app">
                <div className="body">
                    <div className="phone">
                        <div className="content">
                            <div className="circle">
                                <div className="crescent"></div>
                            </div>
                            <label htmlFor="switch">
                                <div className="toggle"></div>
                                <div className="names">
                                    <p className="light">Light</p>
                                    <p className="dark">Dark</p>
                                </div>
                            </label>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
