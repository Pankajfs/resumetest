import { useState } from "react";
import { Upload as UploadIcon, FileText, X, Sparkles, AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { Slider } from "../components/ui/slider";
import { Label } from "../components/ui/label";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "../components/ui/alert";
import { useNavigate } from "react-router";

export default function Upload() {
  const [files, setFiles] = useState<File[]>([]);
  const [jobDescription, setJobDescription] = useState("");
  const [fitThreshold, setFitThreshold] = useState([75]);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const navigate = useNavigate();

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFiles = Array.from(e.dataTransfer.files).filter(
      (file) => file.type === "application/pdf" || file.name.endsWith(".docx")
    );
    setFiles((prev) => [...prev, ...droppedFiles]);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      setFiles((prev) => [...prev, ...selectedFiles]);
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (files.length === 0 || !jobDescription.trim()) {
      return;
    }

    setIsUploading(true);
    
    // Simulate upload progress
    for (let i = 0; i <= 100; i += 10) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      setUploadProgress(i);
    }

    // Simulate API call
    setTimeout(() => {
      navigate("/sessions");
    }, 500);
  };

  const totalSize = files.reduce((acc, file) => acc + file.size, 0);
  const formattedSize = (totalSize / (1024 * 1024)).toFixed(2);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Resume Screening</h1>
        <p className="text-slate-400">Upload resumes and let AI rank them against your job description.</p>
      </div>

      {/* Alert Info */}
      <Alert className="bg-violet-500/10 border-violet-500/30">
        <Sparkles className="h-4 w-4 text-violet-400" />
        <AlertTitle className="text-violet-300">AI-Powered Analysis</AlertTitle>
        <AlertDescription className="text-violet-200/80">
          Our advanced AI will analyze each resume, extract key information, and rank candidates based on their fit with your job requirements.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* File Upload */}
          <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white">Upload Resumes</CardTitle>
              <CardDescription>Drop your PDF or DOCX files here</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`relative border-2 border-dashed rounded-lg p-12 transition-colors ${
                  isDragging
                    ? "border-violet-500 bg-violet-500/10"
                    : "border-slate-700 hover:border-slate-600"
                }`}
              >
                <input
                  type="file"
                  multiple
                  accept=".pdf,.docx"
                  onChange={handleFileInput}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 flex items-center justify-center border border-violet-500/30">
                    <UploadIcon className="w-8 h-8 text-violet-400" />
                  </div>
                  <div>
                    <p className="text-lg font-medium text-white mb-1">
                      Drop files here or click to browse
                    </p>
                    <p className="text-sm text-slate-400">
                      Supports PDF and DOCX files up to 10MB each
                    </p>
                  </div>
                </div>
              </div>

              {/* Uploaded Files */}
              {files.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between mb-2">
                    <Label className="text-white">Uploaded Files ({files.length})</Label>
                    <Badge variant="secondary" className="bg-violet-500/20 text-violet-300 border-violet-500/30">
                      {formattedSize} MB
                    </Badge>
                  </div>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {files.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50 border border-slate-700"
                      >
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-violet-400" />
                          <div>
                            <p className="text-sm font-medium text-white">{file.name}</p>
                            <p className="text-xs text-slate-400">
                              {(file.size / 1024).toFixed(2)} KB
                            </p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeFile(index)}
                          className="text-slate-400 hover:text-red-400 hover:bg-red-500/10"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Job Description */}
          <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white">Job Description</CardTitle>
              <CardDescription>Paste the job requirements and qualifications</CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                placeholder="Enter the job description, required skills, experience, education, etc..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="min-h-[250px] bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-violet-500"
              />
              <p className="text-xs text-slate-400 mt-2">
                {jobDescription.length} characters • The more detailed, the better the AI matching
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Settings Sidebar */}
        <div className="space-y-6">
          {/* Screening Settings */}
          <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white">Screening Settings</CardTitle>
              <CardDescription>Configure your ranking parameters</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Fit Threshold */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-white">Fit Threshold</Label>
                  <Badge variant="secondary" className="bg-violet-500/20 text-violet-300 border-violet-500/30">
                    {fitThreshold[0]}%
                  </Badge>
                </div>
                <Slider
                  value={fitThreshold}
                  onValueChange={setFitThreshold}
                  min={50}
                  max={100}
                  step={5}
                  className="[&_[role=slider]]:bg-violet-500 [&_[role=slider]]:border-violet-600"
                />
                <p className="text-xs text-slate-400">
                  Only show candidates with a match score above this threshold
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Summary */}
          <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-white">Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between py-2 border-b border-slate-800">
                <span className="text-slate-400">Resumes</span>
                <span className="text-white font-semibold">{files.length}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-800">
                <span className="text-slate-400">Total Size</span>
                <span className="text-white font-semibold">{formattedSize} MB</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-800">
                <span className="text-slate-400">Threshold</span>
                <span className="text-white font-semibold">{fitThreshold[0]}%</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-slate-400">Cost</span>
                <span className="text-violet-400 font-semibold">{files.length * 2} Credits</span>
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <Button
            onClick={handleSubmit}
            disabled={files.length === 0 || !jobDescription.trim() || isUploading}
            className="w-full bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isUploading ? (
              <>
                <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 w-4 h-4" />
                Start AI Ranking
              </>
            )}
          </Button>

          {isUploading && (
            <div className="space-y-2">
              <Progress value={uploadProgress} className="h-2" />
              <p className="text-xs text-center text-slate-400">
                Analyzing resumes... {uploadProgress}%
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
