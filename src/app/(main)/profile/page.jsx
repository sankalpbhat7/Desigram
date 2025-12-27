"use client";

import { Button } from "@/components/ui/Button";
import { Settings, Grid, Bookmark, User, Moon, Sun, LogOut, Edit as EditIcon, Archive } from "lucide-react";
import { useTheme } from "next-themes";
import { useState } from "react";
import { signOut } from "next-auth/react";
import { Sheet } from "@/components/ui/Sheet";

export default function ProfilePage() {
  const { setTheme, theme } = useTheme();
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Mock data for now (ideally fetch from session/API)
  const user = {
    username: "sankalp_bhat",
    name: "Sankalp Bhat",
    bio: "Building amazing things 🚀",
    postsCount: 1,
    followers: "1M",
    following: 0,
  };

  return (
    <div className="container max-w-2xl py-8 space-y-8 relative">
      {/* Top Right Actions */}
      <div className="absolute top-0 right-0 md:top-8 md:right-4 flex gap-2">
        <Button variant="ghost" size="icon">
          <EditIcon className="h-6 w-6" />
        </Button>
        <Button variant="ghost" size="icon">
          <Archive className="h-6 w-6" />
        </Button>
        <Button variant="ghost" size="icon" onClick={() => setIsSettingsOpen(true)}>
          <Settings className="h-6 w-6" />
        </Button>
      </div>

      {/* Profile Header */}
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mt-4 md:mt-0">
        <div className="relative group">
          <div className="h-24 w-24 md:h-32 md:w-32 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 p-[2px]">
            <div className="h-full w-full rounded-full bg-background border-2 border-background flex items-center justify-center overflow-hidden">
              <User className="h-12 w-12 text-muted-foreground" />
            </div>
          </div>
          {/* Change Profile Pic Overlay (Visual only for now) */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-white text-xs font-bold">
            Change
          </div>
        </div>

        <div className="flex-1 space-y-4 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <h1 className="text-xl font-bold">{user.username}</h1>
          </div>

          <div className="flex justify-center md:justify-start gap-6 text-sm">
            <span><b>{user.postsCount}</b> posts</span>
            <span><b>{user.followers}</b> followers</span>
            <span><b>{user.following}</b> following</span>
          </div>

          <div className="space-y-1">
            <div className="font-bold text-sm">{user.name}</div>
            <div className="text-sm whitespace-pre-wrap">{user.bio}</div>
          </div>
        </div>
      </div>

      {/* Profile Tabs */}
      <div className="border-t flex justify-center gap-8 text-xs font-bold tracking-widest text-muted-foreground mt-4">
        <div className="border-t border-foreground text-foreground px-4 py-3 flex items-center gap-2 cursor-pointer">
          <Grid className="h-3 w-3" /> POSTS
        </div>
        <div className="px-4 py-3 flex items-center gap-2 cursor-pointer hover:text-foreground transition-colors">
          <Bookmark className="h-3 w-3" /> SAVED
        </div>
      </div>

      {/* Settings Sheet */}
      <Sheet
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        title="Settings & privacy"
      >
        <div className="space-y-6">
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Your App</h4>

            <div className="flex items-center justify-between p-3 bg-card border rounded-md shadow-sm">
              <span className="font-medium text-sm">Appearance</span>
              <div className="flex gap-1">
                <Button
                  variant={theme === 'light' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setTheme('light')}
                  className="h-8"
                >
                  <Sun className="h-4 w-4 mr-2" /> Light
                </Button>
                <Button
                  variant={theme === 'dark' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setTheme('dark')}
                  className="h-8"
                >
                  <Moon className="h-4 w-4 mr-2" /> Dark
                </Button>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Account</h4>

            <div className="flex items-center justify-between p-3 bg-card border rounded-md shadow-sm">
              <span className="font-medium text-sm">Account Type</span>
              <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded">Personal</span>
            </div>
          </div>

          <div className="pt-4 border-t">
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20"
              onClick={() => signOut({ callbackUrl: "/login" })}
            >
              <LogOut className="h-4 w-4 mr-2" /> Log out
            </Button>
          </div>
        </div>
      </Sheet>
    </div>
  );
}
