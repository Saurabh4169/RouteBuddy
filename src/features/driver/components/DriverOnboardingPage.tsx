import { AlertCircle, UploadCloud } from 'lucide-react';
import { useState } from 'react';
import { PageHeader } from '@/components/shared/PageHeader';
import { SkeletonCard } from '@/components/shared/SkeletonCard';
import { StatusBadge } from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { formatDateIN } from '@/lib/formatters';
import { useDriverDocuments, useUploadDriverDoc } from '../hooks/useDriver';

export function DriverOnboardingPage() {
  const { data: docs, isLoading } = useDriverDocuments();
  const uploadDoc = useUploadDriverDoc();
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
  const [expiryDate, setExpiryDate] = useState('2028-12-31');

  const verifiedOrPending =
    docs?.filter((d) => d.status === 'verified' || d.status === 'pending_review').length ?? 0;
  const totalDocs = docs?.length ?? 6;
  const pct = Math.round((verifiedOrPending / Math.max(1, totalDocs)) * 100);

  const handleFileChange = (docId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    uploadDoc.mutate({ docId, file, expiryDate });
    setSelectedDocId(null);
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Driver Compliance & Documents"
        description="Upload valid DL, RC, insurance, fitness, and PUC. Images are compressed to ≤200KB WebP automatically."
      />

      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="space-y-2.5 p-4">
          <div className="flex items-center justify-between text-sm font-semibold">
            <span>Verification Checklist Progress</span>
            <span>
              {verifiedOrPending} / {totalDocs} submitted
            </span>
          </div>
          <Progress value={pct} />
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <AlertCircle className="h-3.5 w-3.5 text-amber-600" />
            Bookings pause automatically if commercial insurance or PUC expires.
          </p>
        </CardContent>
      </Card>

      {isLoading ? (
        <SkeletonCard lines={5} />
      ) : (
        <div className="grid gap-3">
          {docs?.map((doc) => (
            <Card key={doc.id}>
              <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-2">
                <div>
                  <CardTitle className="text-sm font-semibold">{doc.label}</CardTitle>
                  <p className="text-xs text-muted-foreground">{doc.requiredFor}</p>
                </div>
                <StatusBadge status={doc.status} />
              </CardHeader>
              <CardContent className="space-y-3 text-xs">
                {doc.fileName ? (
                  <p className="text-muted-foreground">
                    File: <strong className="text-foreground">{doc.fileName}</strong> ({doc.sizeKb} KB)
                    {doc.expiryDate ? ` • Expires ${formatDateIN(doc.expiryDate)}` : ''}
                  </p>
                ) : (
                  <p className="text-muted-foreground">Not uploaded yet.</p>
                )}

                {selectedDocId === doc.id ? (
                  <div className="space-y-2 rounded-xl border border-border bg-muted/40 p-3">
                    <div className="space-y-1">
                      <Label htmlFor={`exp-${doc.id}`} className="text-xs">
                        Document Expiry Date
                      </Label>
                      <Input
                        id={`exp-${doc.id}`}
                        type="date"
                        value={expiryDate}
                        onChange={(e) => setExpiryDate(e.target.value)}
                      />
                    </div>
                    <Label
                      htmlFor={`file-${doc.id}`}
                      className="flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-primary bg-card px-3 text-xs font-semibold text-primary hover:bg-primary/5"
                    >
                      <UploadCloud className="h-4 w-4" /> Choose Image / PDF
                    </Label>
                    <input
                      id={`file-${doc.id}`}
                      type="file"
                      accept="image/*,.pdf"
                      className="sr-only"
                      onChange={(e) => handleFileChange(doc.id, e)}
                    />
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedDocId(doc.id)}
                    className="gap-1.5"
                  >
                    <UploadCloud className="h-3.5 w-3.5" />
                    {doc.fileName ? 'Replace Document' : 'Upload Document'}
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
