"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Info, X, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"

interface InfoHelpButtonProps {
    title: string
    description: string
    guidance?: string
}

export function InfoHelpButton({ title, description, guidance }: InfoHelpButtonProps) {
    const [isOpen, setIsOpen] = React.useState(false)

    return (
        <>
            <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8 text-muted-foreground hover:text-primary"
                onClick={() => setIsOpen(true)}
                title="Information & Help"
            >
                <Info className="h-4 w-4" />
            </Button>

            <AnimatePresence>
                {isOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="absolute inset-0"
                        />
                        <motion.div
                            initial={{ scale: 0.95, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.95, opacity: 0 }}
                            className="w-full max-w-lg relative"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Card className="shadow-xl border-2">
                                <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    className="absolute right-2 top-2 h-8 w-8"
                                    onClick={() => setIsOpen(false)}
                                >
                                    <X className="h-4 w-4" />
                                </Button>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Info className="h-5 w-5 text-primary" />
                                        {title}
                                    </CardTitle>
                                    <CardDescription>
                                        Feature Guide
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="space-y-2">
                                        <h4 className="font-semibold text-sm text-foreground">What is this?</h4>
                                        <p className="text-sm text-muted-foreground">
                                            {description}
                                        </p>
                                    </div>

                                    {guidance && (
                                        <div className="space-y-2">
                                            <h4 className="font-semibold text-sm text-foreground">How to use / Estimate:</h4>
                                            <p className="text-sm text-muted-foreground whitespace-pre-line">
                                                {guidance}
                                            </p>
                                        </div>
                                    )}

                                    <div className="rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 p-3 mt-4">
                                        <div className="flex items-start gap-2">
                                            <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-500 mt-0.5 shrink-0" />
                                            <div className="space-y-1">
                                                <p className="text-xs font-bold text-amber-800 dark:text-amber-400">Disclaimer</p>
                                                <p className="text-xs text-amber-700 dark:text-amber-500/90 leading-relaxed">
                                                    These calculations are for illustration purposes only. The projections are not guaranteed and do not represent the returns of any specific scheme. Mutual Fund investments are subject to market risks. Please consult with a financial advisor before making any investment decisions. This application and its owners are not responsible for any financial losses.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    )
}
