import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Copy, Download } from 'lucide-react';

export default function LanguageToolsPage() {
  return (
    <div className="flex justify-center">
        <div className="w-full max-w-2xl">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Unified Language Tools</CardTitle>
                    <CardDescription>Correct grammar, rewrite, or translate your text all in one place.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="input-text">Your Text</Label>
                        <Textarea id="input-text" placeholder="Enter your text here..." rows={8} />
                    </div>
                    
                    <div className="space-y-4">
                        <h3 className="font-semibold text-sm">Operations</h3>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                            <div className="flex items-center space-x-2">
                                <Checkbox id="grammar-check" />
                                <Label htmlFor="grammar-check">Grammar/Spelling Correction</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Checkbox id="rewrite" />
                                <Label htmlFor="rewrite">Rewrite/Paraphrase</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Checkbox id="translate" />
                                <Label htmlFor="translate">Translate</Label>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="source-language">Source Language</Label>
                            <Select>
                                <SelectTrigger id="source-language">
                                    <SelectValue placeholder="Auto-detect" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="en">English</SelectItem>
                                    <SelectItem value="es">Spanish</SelectItem>
                                    <SelectItem value="fr">French</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="target-language">Target Language</Label>
                            <Select>
                                <SelectTrigger id="target-language">
                                    <SelectValue placeholder="Select language" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="en">English</SelectItem>
                                    <SelectItem value="es">Spanish</SelectItem>
                                    <SelectItem value="fr">French</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    
                    <Button className="w-full">Process Text</Button>

                    <div className="space-y-2 pt-4 border-t">
                        <Label htmlFor="output-text">Processed Output</Label>
                        <Textarea id="output-text" readOnly rows={8} className="bg-secondary/50"/>
                    </div>
                    
                    <div className="flex gap-2">
                        <Button variant="outline"><Copy className="mr-2 h-4 w-4" /> Copy</Button>
                        <Button variant="outline"><Download className="mr-2 h-4 w-4" /> Download</Button>
                    </div>

                </CardContent>
            </Card>
        </div>
    </div>
  );
}
