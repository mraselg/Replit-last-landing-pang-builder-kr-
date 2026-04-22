import { useState, useEffect } from 'react';
import { useParams, useLocation } from 'wouter';
import { useGetPage, useUpdatePage, usePublishPage } from '@workspace/api-client-react';
import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Save, Globe, ArrowLeft, Plus, Trash2, GripVertical, Type, Image as ImageIcon, Square, MousePointerClick, Layers, Smartphone, Monitor, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

type Block = { id: string; type: 'heading' | 'text' | 'image' | 'button'; content: any };
type Section = { id: string; name: string; blocks: Block[] };

const BLOCK_TYPES = [
  { type: 'heading', icon: Type, label: 'Heading', labelBn: 'হেডিং' },
  { type: 'text', icon: Type, label: 'Text', labelBn: 'টেক্সট' },
  { type: 'image', icon: ImageIcon, label: 'Image', labelBn: 'ছবি' },
  { type: 'button', icon: MousePointerClick, label: 'Button', labelBn: 'বাটন' },
] as const;

export default function Builder() {
  const params = useParams<{ id: string }>();
  const pageId = Number(params.id);
  const [, setLocation] = useLocation();
  const { language } = useLanguage();
  const { toast } = useToast();
  const isBn = language === 'bn';

  const { data: page, isLoading } = useGetPage(pageId);
  const update = useUpdatePage();
  const pub = usePublishPage();

  const [sections, setSections] = useState<Section[]>([]);
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  const [activeBlockId, setActiveBlockId] = useState<string | null>(null);
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [title, setTitle] = useState('');

  useEffect(() => {
    if (page) {
      setTitle(page.title);
      const content: any = page.content || {};
      if (Array.isArray(content.sections) && content.sections.length > 0) {
        setSections(content.sections);
      } else {
        setSections([{ id: crypto.randomUUID(), name: 'Hero', blocks: [
          { id: crypto.randomUUID(), type: 'heading', content: { text: page.title, level: 1 } },
          { id: crypto.randomUUID(), type: 'text', content: { text: 'Welcome to your new page' } },
          { id: crypto.randomUUID(), type: 'button', content: { text: 'Get Started', url: '#' } },
        ]}]);
      }
    }
  }, [page]);

  const addSection = () => {
    const newSection: Section = { id: crypto.randomUUID(), name: `Section ${sections.length + 1}`, blocks: [] };
    setSections([...sections, newSection]);
    setActiveSectionId(newSection.id);
  };

  const removeSection = (id: string) => setSections(sections.filter((s) => s.id !== id));

  const moveSection = (idx: number, dir: -1 | 1) => {
    const arr = [...sections];
    const target = idx + dir;
    if (target < 0 || target >= arr.length) return;
    [arr[idx], arr[target]] = [arr[target], arr[idx]];
    setSections(arr);
  };

  const addBlock = (sectionId: string, type: Block['type']) => {
    const defaults: Record<Block['type'], any> = {
      heading: { text: 'New Heading', level: 2 },
      text: { text: 'New paragraph text' },
      image: { url: 'https://placehold.co/600x400/orange/white?text=Image' },
      button: { text: 'Click Me', url: '#' },
    };
    setSections(sections.map((s) => s.id === sectionId
      ? { ...s, blocks: [...s.blocks, { id: crypto.randomUUID(), type, content: defaults[type] }] }
      : s));
  };

  const updateBlock = (sectionId: string, blockId: string, content: any) => {
    setSections(sections.map((s) => s.id === sectionId
      ? { ...s, blocks: s.blocks.map((b) => b.id === blockId ? { ...b, content } : b) }
      : s));
  };

  const removeBlock = (sectionId: string, blockId: string) => {
    setSections(sections.map((s) => s.id === sectionId
      ? { ...s, blocks: s.blocks.filter((b) => b.id !== blockId) }
      : s));
    setActiveBlockId(null);
  };

  const handleSave = () => {
    update.mutate({ id: pageId, data: { title, content: { sections } } }, {
      onSuccess: () => toast({ title: isBn ? 'সংরক্ষিত!' : 'Saved!' }),
      onError: (e: any) => toast({ title: 'Error', description: e.message, variant: 'destructive' }),
    });
  };

  const handlePublish = () => {
    update.mutate({ id: pageId, data: { title, content: { sections } } }, {
      onSuccess: () => {
        pub.mutate({ id: pageId }, {
          onSuccess: () => toast({ title: isBn ? 'পাবলিশড!' : 'Published!', description: isBn ? 'আপনার পেজ এখন লাইভ' : 'Your page is now live' }),
        });
      }
    });
  };

  const activeSection = sections.find((s) => s.id === activeSectionId);
  const activeBlock = activeSection?.blocks.find((b) => b.id === activeBlockId);

  if (isLoading) return <div className="min-h-screen grid place-items-center text-muted-foreground">{isBn ? 'লোড হচ্ছে...' : 'Loading...'}</div>;
  if (!page) return <div className="min-h-screen grid place-items-center text-muted-foreground">{isBn ? 'পেজ পাওয়া যায়নি' : 'Page not found'}</div>;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Top toolbar */}
      <header className="h-16 border-b border-border bg-card/40 backdrop-blur-md flex items-center justify-between px-4 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => setLocation('/dashboard/pages')}><ArrowLeft className="h-4 w-4" /></Button>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} className="w-64 h-9" data-testid="input-page-title" />
        </div>
        <div className="flex items-center gap-2">
          <div className="flex bg-secondary rounded-lg p-1">
            <Button size="sm" variant={device === 'desktop' ? 'default' : 'ghost'} className="h-7" onClick={() => setDevice('desktop')}><Monitor className="h-4 w-4" /></Button>
            <Button size="sm" variant={device === 'mobile' ? 'default' : 'ghost'} className="h-7" onClick={() => setDevice('mobile')}><Smartphone className="h-4 w-4" /></Button>
          </div>
          <Button variant="outline" size="sm" onClick={handleSave} disabled={update.isPending} data-testid="button-save"><Save className="h-4 w-4 mr-1.5" /> {isBn ? 'সংরক্ষণ' : 'Save'}</Button>
          <Button size="sm" className="bg-gradient-primary text-primary-foreground shadow-glow" onClick={handlePublish} disabled={pub.isPending} data-testid="button-publish"><Globe className="h-4 w-4 mr-1.5" /> {isBn ? 'পাবলিশ' : 'Publish'}</Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left: Sections list */}
        <aside className="w-64 border-r border-border bg-card/30 overflow-y-auto p-3">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold flex items-center gap-1.5"><Layers className="h-4 w-4" /> {isBn ? 'সেকশন' : 'Sections'}</h3>
            <Button size="icon" variant="ghost" className="h-7 w-7" onClick={addSection} data-testid="button-add-section"><Plus className="h-4 w-4" /></Button>
          </div>
          <div className="space-y-1.5">
            {sections.map((s, idx) => (
              <div key={s.id} className={cn('flex items-center gap-1 group rounded-lg p-2 cursor-pointer hover:bg-secondary/50', activeSectionId === s.id && 'bg-secondary border border-primary/40')} onClick={() => { setActiveSectionId(s.id); setActiveBlockId(null); }}>
                <GripVertical className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-sm flex-1 truncate">{s.name}</span>
                <button onClick={(e) => { e.stopPropagation(); moveSection(idx, -1); }} className="opacity-0 group-hover:opacity-100 text-xs hover:text-primary px-1">↑</button>
                <button onClick={(e) => { e.stopPropagation(); moveSection(idx, 1); }} className="opacity-0 group-hover:opacity-100 text-xs hover:text-primary px-1">↓</button>
                <button onClick={(e) => { e.stopPropagation(); removeSection(s.id); }} className="opacity-0 group-hover:opacity-100 text-destructive px-1"><Trash2 className="h-3 w-3" /></button>
              </div>
            ))}
          </div>

          {activeSection && (
            <div className="mt-6 pt-4 border-t border-border">
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-1.5"><Square className="h-4 w-4" /> {isBn ? 'ব্লক যোগ করুন' : 'Add Blocks'}</h3>
              <div className="grid grid-cols-2 gap-2">
                {BLOCK_TYPES.map((bt) => (
                  <button key={bt.type} onClick={() => addBlock(activeSection.id, bt.type)} className="p-3 rounded-lg border border-border hover:border-primary/40 hover:bg-primary/5 transition-colors text-xs flex flex-col items-center gap-1.5" data-testid={`button-add-${bt.type}`}>
                    <bt.icon className="h-4 w-4" />
                    {isBn ? bt.labelBn : bt.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </aside>

        {/* Center: Canvas */}
        <main className="flex-1 overflow-y-auto p-8 bg-secondary/20">
          <div className={cn('mx-auto bg-background rounded-xl shadow-card border border-border min-h-full transition-all', device === 'mobile' ? 'max-w-sm' : 'max-w-5xl')}>
            {sections.length === 0 ? (
              <div className="text-center py-20 text-muted-foreground">
                <Sparkles className="h-12 w-12 mx-auto opacity-30 mb-3" />
                <p>{isBn ? 'প্রথম সেকশন যোগ করে শুরু করুন' : 'Add your first section to get started'}</p>
                <Button onClick={addSection} className="mt-4 bg-gradient-primary text-primary-foreground"><Plus className="h-4 w-4 mr-1.5" /> {isBn ? 'সেকশন যোগ করুন' : 'Add Section'}</Button>
              </div>
            ) : sections.map((section) => (
              <div key={section.id} className={cn('p-8 border-b border-dashed border-border/40 last:border-b-0', activeSectionId === section.id && 'ring-2 ring-primary/40 ring-inset')} onClick={() => setActiveSectionId(section.id)}>
                {section.blocks.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-8">{isBn ? 'সাইডবার থেকে ব্লক যোগ করুন' : 'Add blocks from the sidebar'}</p>
                ) : section.blocks.map((block) => (
                  <div key={block.id} className={cn('group relative my-3 cursor-pointer', activeBlockId === block.id && 'ring-2 ring-primary rounded-lg')} onClick={(e) => { e.stopPropagation(); setActiveSectionId(section.id); setActiveBlockId(block.id); }}>
                    {block.type === 'heading' && <h2 className="text-3xl font-bold">{block.content.text}</h2>}
                    {block.type === 'text' && <p className="text-base text-muted-foreground">{block.content.text}</p>}
                    {block.type === 'image' && <img src={block.content.url} alt="" className="w-full max-w-2xl rounded-lg" />}
                    {block.type === 'button' && (
                      <a href={block.content.url} className="inline-block bg-gradient-primary text-primary-foreground px-6 py-2.5 rounded-lg font-medium shadow-glow">{block.content.text}</a>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </main>

        {/* Right: Properties */}
        <aside className="w-72 border-l border-border bg-card/30 overflow-y-auto p-4">
          <h3 className="text-sm font-semibold mb-4">{isBn ? 'প্রপার্টিজ' : 'Properties'}</h3>
          {!activeBlock ? (
            <p className="text-xs text-muted-foreground">{isBn ? 'একটি ব্লক সিলেক্ট করুন' : 'Select a block to edit'}</p>
          ) : (
            <Card className="glass">
              <CardContent className="p-4 space-y-3">
                <p className="text-xs uppercase font-semibold text-muted-foreground">{activeBlock.type}</p>
                {(activeBlock.type === 'heading' || activeBlock.type === 'text' || activeBlock.type === 'button') && (
                  <div className="space-y-1.5">
                    <Label className="text-xs">{isBn ? 'টেক্সট' : 'Text'}</Label>
                    <Textarea value={activeBlock.content.text || ''} onChange={(e) => updateBlock(activeSection!.id, activeBlock.id, { ...activeBlock.content, text: e.target.value })} rows={3} data-testid="input-block-text" />
                  </div>
                )}
                {(activeBlock.type === 'image' || activeBlock.type === 'button') && (
                  <div className="space-y-1.5">
                    <Label className="text-xs">{activeBlock.type === 'image' ? (isBn ? 'ছবির URL' : 'Image URL') : (isBn ? 'লিংক URL' : 'Link URL')}</Label>
                    <Input value={activeBlock.content.url || ''} onChange={(e) => updateBlock(activeSection!.id, activeBlock.id, { ...activeBlock.content, url: e.target.value })} data-testid="input-block-url" />
                  </div>
                )}
                <Button variant="outline" size="sm" className="w-full text-destructive hover:text-destructive" onClick={() => removeBlock(activeSection!.id, activeBlock.id)} data-testid="button-delete-block">
                  <Trash2 className="h-3.5 w-3.5 mr-1.5" /> {isBn ? 'ডিলিট' : 'Delete'}
                </Button>
              </CardContent>
            </Card>
          )}
        </aside>
      </div>
    </div>
  );
}
