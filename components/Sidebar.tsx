"use client"

import { motion, AnimatePresence } from "framer-motion"
import { FolderList } from "./FolderList"
import { Separator } from "@/components/ui/separator"
import { useUIStore } from "@/stores/ui-store"
import { Button } from "@/components/ui/button"
import { Moon, Sun, X } from "lucide-react"
import { cn } from "@/lib/utils"

export function Sidebar() {
  const { sidebarOpen, setSidebarOpen, theme, toggleTheme } = useUIStore()

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: sidebarOpen ? 0 : -300,
        }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className={cn(
          "fixed left-0 top-0 z-50 h-full w-64 border-r bg-background p-4 lg:static lg:z-auto lg:translate-x-0",
          !sidebarOpen && "hidden lg:block"
        )}
      >
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold">Snippets</h1>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="h-8 w-8"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(false)}
              className="h-8 w-8 lg:hidden"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <Separator className="mb-4" />
        <FolderList />
      </motion.aside>
    </>
  )
}
