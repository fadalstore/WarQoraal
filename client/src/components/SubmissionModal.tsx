import { useState } from "react";
import { X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { insertArticleSchema, type InsertArticle } from "@shared/schema";
import { z } from "zod";

interface SubmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const formSchema = insertArticleSchema.extend({
  title: z.string().min(10, "Cinwaanka waa inuu ka kooban yahay ugu yaraan 10 xaraf"),
  excerpt: z.string().min(20, "Maqaalka gaabanu waa inuu ka kooban yahay ugu yaraan 20 xaraf"),
  content: z.string().min(50, "Maqaalka dhammaan waa inuu ka kooban yahay ugu yaraan 50 xaraf"),
  author: z.string().min(2, "Magacu waa inuu ka kooban yahay ugu yaraan 2 xaraf"),
  category: z.string().min(1, "Fadlan dooro qaybta"),
});

export default function SubmissionModal({ isOpen, onClose }: SubmissionModalProps) {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    excerpt: "",
    content: "",
    imageUrl: "",
    author: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createArticleMutation = useMutation({
    mutationFn: async (articleData: InsertArticle) => {
      const response = await apiRequest('POST', '/api/articles', articleData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/articles'] });
      toast({
        title: "Guul",
        description: "Wararka ayaa si guul leh loo gudbiyay!",
      });
      handleClose();
    },
    onError: (error: any) => {
      toast({
        title: "Khalad",
        description: "Waa la waayay in la gudbiyo wararka. Fadlan isku day mar kale.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const validatedData = formSchema.parse(formData);
      setErrors({});
      createArticleMutation.mutate(validatedData);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path) {
            newErrors[err.path[0]] = err.message;
          }
        });
        setErrors(newErrors);
      }
    }
  };

  const handleClose = () => {
    setFormData({
      title: "",
      category: "",
      excerpt: "",
      content: "",
      imageUrl: "",
      author: "",
    });
    setErrors({});
    onClose();
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" data-testid="submission-modal">
      <div className="bg-card rounded-lg border border-border max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-foreground" data-testid="modal-title">Gudbii War Cusub</h3>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={handleClose}
              className="text-muted-foreground hover:text-foreground"
              data-testid="button-close-modal"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="title" className="block text-sm font-medium text-foreground mb-2">
                Cinwaanka Wararka
              </Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="Gali cinwaanka wararka"
                className={errors.title ? "border-destructive" : ""}
                data-testid="input-title"
              />
              {errors.title && <p className="text-destructive text-sm mt-1">{errors.title}</p>}
            </div>
            
            <div>
              <Label htmlFor="category" className="block text-sm font-medium text-foreground mb-2">
                Qaybta
              </Label>
              <Select value={formData.category} onValueChange={(value) => handleInputChange('category', value)}>
                <SelectTrigger className={errors.category ? "border-destructive" : ""} data-testid="select-category">
                  <SelectValue placeholder="Dooro qaybta" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="siyaasad">Siyaasad</SelectItem>
                  <SelectItem value="ciyaaraha">Ciyaaraha</SelectItem>
                  <SelectItem value="tiknooloji">Tiknooloji</SelectItem>
                  <SelectItem value="degaan">Degaan</SelectItem>
                  <SelectItem value="ganacsi">Ganacsi</SelectItem>
                  <SelectItem value="waxbarasho">Waxbarasho</SelectItem>
                </SelectContent>
              </Select>
              {errors.category && <p className="text-destructive text-sm mt-1">{errors.category}</p>}
            </div>
            
            <div>
              <Label htmlFor="excerpt" className="block text-sm font-medium text-foreground mb-2">
                Maqaal Gaaban
              </Label>
              <Textarea
                id="excerpt"
                value={formData.excerpt}
                onChange={(e) => handleInputChange('excerpt', e.target.value)}
                rows={3}
                placeholder="Qor maqaal gaaban oo ku saabsan wararka"
                className={errors.excerpt ? "border-destructive" : ""}
                data-testid="textarea-excerpt"
              />
              {errors.excerpt && <p className="text-destructive text-sm mt-1">{errors.excerpt}</p>}
            </div>
            
            <div>
              <Label htmlFor="content" className="block text-sm font-medium text-foreground mb-2">
                Maqaalka Dhammaan
              </Label>
              <Textarea
                id="content"
                value={formData.content}
                onChange={(e) => handleInputChange('content', e.target.value)}
                rows={8}
                placeholder="Qor maqaalka oo dhammaan"
                className={errors.content ? "border-destructive" : ""}
                data-testid="textarea-content"
              />
              {errors.content && <p className="text-destructive text-sm mt-1">{errors.content}</p>}
            </div>
            
            <div>
              <Label htmlFor="imageUrl" className="block text-sm font-medium text-foreground mb-2">
                Sawirka URL (Ikhtiyaari)
              </Label>
              <Input
                id="imageUrl"
                type="url"
                value={formData.imageUrl}
                onChange={(e) => handleInputChange('imageUrl', e.target.value)}
                placeholder="https://example.com/image.jpg"
                data-testid="input-image-url"
              />
            </div>
            
            <div>
              <Label htmlFor="author" className="block text-sm font-medium text-foreground mb-2">
                Magacaaga
              </Label>
              <Input
                id="author"
                value={formData.author}
                onChange={(e) => handleInputChange('author', e.target.value)}
                placeholder="Gali magacaaga dhammaan"
                className={errors.author ? "border-destructive" : ""}
                data-testid="input-author"
              />
              {errors.author && <p className="text-destructive text-sm mt-1">{errors.author}</p>}
            </div>
            
            <div className="flex items-center justify-end space-x-4 pt-4">
              <Button
                type="button"
                variant="ghost"
                onClick={handleClose}
                data-testid="button-cancel"
              >
                Ka Noqo
              </Button>
              <Button
                type="submit"
                disabled={createArticleMutation.isPending}
                className="bg-primary hover:bg-primary/90 text-primary-foreground"
                data-testid="button-submit"
              >
                <Send className="h-4 w-4 mr-2" />
                {createArticleMutation.isPending ? "Gudbinaayo..." : "Gudbii Wararka"}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
