import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mic, MicOff, Volume2, RotateCcw, TrendingUp, BarChart3 } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Navigation } from "@/components/Navigation";
import { cn } from "@/lib/utils";

const sampleSentences = [
  "The quick brown fox jumps over the lazy dog.",
  "She sells seashells by the seashore.",
  "How much wood would a woodchuck chuck?",
  "Peter Piper picked a peck of pickled peppers.",
  "Betty Botter bought some butter, but she said the butter's bitter.",
];

const Learning = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const isDyslexiaFriendly = searchParams.get('dyslexia') === 'true';
  
  const [currentSentence, setCurrentSentence] = useState(sampleSentences[0]);
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [results, setResults] = useState<Array<{word: string, correct: boolean, suggestion?: string}>>([]);
  const [score, setScore] = useState(0);
  const [accuracy, setAccuracy] = useState(85);

  const playTTS = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(currentSentence);
      utterance.rate = isDyslexiaFriendly ? 0.8 : 1.0;
      speechSynthesis.speak(utterance);
    }
  };

  const refreshSentence = () => {
    const randomIndex = Math.floor(Math.random() * sampleSentences.length);
    setCurrentSentence(sampleSentences[randomIndex]);
    setTranscript("");
    setResults([]);
    setScore(0);
  };

  const startRecording = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';
      
      recognition.onstart = () => setIsRecording(true);
      recognition.onend = () => setIsRecording(false);
      
      recognition.onresult = (event: any) => {
        const result = event.results[0][0].transcript;
        setTranscript(result);
        checkSpelling(result);
      };
      
      recognition.start();
    }
  };

  const checkSpelling = (spokenText: string) => {
    const originalWords = currentSentence.toLowerCase().replace(/[.,!?]/g, '').split(' ');
    const spokenWords = spokenText.toLowerCase().replace(/[.,!?]/g, '').split(' ');
    
    const wordResults = originalWords.map((originalWord, index) => {
      const spokenWord = spokenWords[index] || '';
      const correct = originalWord === spokenWord;
      
      return {
        word: originalWord,
        correct,
        suggestion: !correct ? originalWord : undefined,
      };
    });
    
    setResults(wordResults);
    const correctCount = wordResults.filter(r => r.correct).length;
    const newScore = Math.round((correctCount / originalWords.length) * 100);
    setScore(newScore);
  };

  return (
    <div className="min-h-screen p-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Practice Area */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="glass-card border-0 animate-fade-in-up">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-2xl font-bold text-foreground">
                      Spelling Practice
                    </CardTitle>
                    <p className="text-foreground-muted mt-1">
                      Listen, repeat, and spell aloud. The model checks each word and highlights errors.
                    </p>
                  </div>
                  {isDyslexiaFriendly && (
                    <Badge className="bg-gradient-secondary text-secondary-foreground">
                      Dyslexia-Friendly Mode
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Sentence Display */}
                <div className="gradient-surface p-6 rounded-xl">
                  <p className={cn(
                    "text-xl font-semibold text-foreground leading-relaxed",
                    isDyslexiaFriendly && "font-dyslexic text-2xl"
                  )}>
                    {currentSentence}
                  </p>
                  
                  <div className="flex gap-3 mt-4">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={playTTS}
                      className="interactive-scale focus-ring"
                    >
                      <Volume2 className="w-4 h-4 mr-2" />
                      Listen
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={refreshSentence}
                      className="glass-surface interactive-scale focus-ring"
                    >
                      <RotateCcw className="w-4 h-4 mr-2" />
                      New Sentence
                    </Button>
                  </div>
                </div>

                {/* Speech Recorder */}
                <div className="text-center space-y-4">
                  <p className="text-foreground-muted">
                    Tap the mic and read the sentence aloud — speak clearly.
                  </p>
                  
                  <Button
                    onClick={startRecording}
                    disabled={isRecording}
                    className={cn(
                      "w-20 h-20 rounded-full p-0 interactive-scale focus-ring shadow-glow transition-all duration-300",
                      isRecording 
                        ? "bg-gradient-accent animate-glow-pulse" 
                        : "bg-gradient-primary hover:opacity-90"
                    )}
                  >
                    {isRecording ? (
                      <MicOff className="w-8 h-8" />
                    ) : (
                      <Mic className="w-8 h-8" />
                    )}
                  </Button>
                  
                  {isRecording && (
                    <p className="text-accent font-medium animate-fade-in-up">
                      Listening...
                    </p>
                  )}
                  
                  <p className="text-xs text-muted-foreground">
                    We only use audio to check spelling accuracy.
                  </p>
                </div>

                {/* Results */}
                {transcript && (
                  <div className="space-y-4 animate-fade-in-up">
                    <div className="glass-surface p-4 rounded-lg">
                      <h3 className="font-semibold text-foreground mb-2">What you said:</h3>
                      <p className="text-foreground-muted">{transcript}</p>
                    </div>
                    
                    {results.length > 0 && (
                      <div className="space-y-3">
                        <h3 className="font-semibold text-foreground">Word Analysis:</h3>
                        <div className="flex flex-wrap gap-2">
                          {results.map((result, index) => (
                            <span
                              key={index}
                              className={cn(
                                "px-3 py-1 rounded-lg font-medium transition-all duration-300",
                                result.correct
                                  ? "bg-success/20 text-success border border-success/30 animate-bounce-subtle"
                                  : "bg-danger/20 text-danger border border-danger/30 animate-shake"
                              )}
                            >
                              {result.word}
                              {result.suggestion && (
                                <span className="text-xs block">→ {result.suggestion}</span>
                              )}
                            </span>
                          ))}
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-primary">{score}%</div>
                              <div className="text-xs text-muted-foreground">Score</div>
                            </div>
                          </div>
                          
                          <div className="flex gap-2">
                            <Button
                              onClick={() => {
                                setTranscript("");
                                setResults([]);
                                setScore(0);
                              }}
                              className="bg-gradient-primary hover:opacity-90 interactive-scale focus-ring"
                            >
                              Try Again
                            </Button>
                            <Button
                              onClick={() => navigate("/progress")}
                              variant="outline"
                              className="glass-surface interactive-scale focus-ring"
                            >
                              <BarChart3 className="w-4 h-4 mr-2" />
                              View Progress
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="glass-card border-0 animate-slide-in-left stagger-1">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-foreground">
                  Quick Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-foreground-muted">
                  <li>• Slow down — pronounce clearly.</li>
                  <li>• Break the word into syllables.</li>
                  <li>• Use phonetics if stuck.</li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="glass-card border-0 animate-slide-in-left stagger-2">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-foreground">
                  Recent Accuracy
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <div className="absolute inset-0 bg-gradient-primary rounded-full opacity-20"></div>
                  <div className="absolute inset-2 glass-surface rounded-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">{accuracy}%</div>
                      <div className="text-xs text-muted-foreground">Accuracy</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="glass-card border-0 animate-slide-in-left stagger-3">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-foreground">
                  Next Suggestions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {["Vowel Sounds", "Silent Letters", "Double Consonants"].map((suggestion, index) => (
                  <div
                    key={suggestion}
                    className={cn(
                      "p-3 glass-surface rounded-lg hover:bg-surface/50 transition-colors cursor-pointer",
                      `animate-fade-in-up stagger-${index + 1}`
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">{suggestion}</span>
                      <TrendingUp className="w-4 h-4 text-accent" />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      <Navigation />
    </div>
  );
};

export default Learning;