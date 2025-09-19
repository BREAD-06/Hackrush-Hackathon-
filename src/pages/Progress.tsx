import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Download, TrendingUp, Target, BookOpen, Award } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Navigation } from "@/components/Navigation";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Area, AreaChart } from 'recharts';
import { cn } from "@/lib/utils";

// Mock data - in real app this would come from API
const skillsData = [
  { skill: 'Vowel Sounds', accuracy: 92, attempts: 45, color: '#7dd3fc' },
  { skill: 'Silent Letters', accuracy: 78, attempts: 32, color: '#c084fc' },
  { skill: 'Double Consonants', accuracy: 85, attempts: 28, color: '#34d399' },
  { skill: 'Phonetics', accuracy: 71, attempts: 23, color: '#fb7185' },
  { skill: 'Word Endings', accuracy: 88, attempts: 19, color: '#ffd166' },
];

const trendsData = [
  { date: '2024-09-12', accuracy: 65 },
  { date: '2024-09-13', accuracy: 72 },
  { date: '2024-09-14', accuracy: 69 },
  { date: '2024-09-15', accuracy: 78 },
  { date: '2024-09-16', accuracy: 82 },
  { date: '2024-09-17', accuracy: 85 },
  { date: '2024-09-18', accuracy: 88 },
  { date: '2024-09-19', accuracy: 91 },
];

const focusAreas = [
  { skill: 'Silent Letters', accuracy: 78, attempts: 32, recommendation: 'Practice "knight", "lamb", "comb"' },
  { skill: 'Phonetics', accuracy: 71, attempts: 23, recommendation: 'Focus on /th/ and /ch/ sounds' },
  { skill: 'Word Endings', accuracy: 88, attempts: 19, recommendation: 'Review -tion, -sion patterns' },
];

const Progress = () => {
  const [overallAccuracy, setOverallAccuracy] = useState(0);
  const [sessionCount, setSessionCount] = useState(0);

  useEffect(() => {
    // Animate overall accuracy on load
    const timer = setTimeout(() => {
      setOverallAccuracy(85);
      setSessionCount(24);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card p-3 border-0 shadow-medium">
          <p className="text-foreground font-medium">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-foreground-muted text-sm">
              {entry.name}: {entry.value}{entry.name.includes('Accuracy') ? '%' : ''}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen p-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in-down">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Your Learning Insights
              </h1>
              <p className="text-lg text-foreground-muted">
                Strengths, weaknesses and progress — colourful, animated and easy to read.
              </p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="glass-surface interactive-scale focus-ring">
                <Calendar className="w-4 h-4 mr-2" />
                Last 30 Days
              </Button>
              <Button variant="outline" className="glass-surface interactive-scale focus-ring">
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
            </div>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Skills Accuracy Bar Chart */}
          <Card className="lg:col-span-7 glass-card border-0 animate-fade-in-up stagger-1">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-foreground flex items-center">
                <Target className="w-5 h-5 mr-2 text-primary" />
                Accuracy by Skill
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={skillsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
                  <XAxis 
                    dataKey="skill" 
                    tick={{ fill: 'hsl(var(--foreground-muted))', fontSize: 12 }}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis tick={{ fill: 'hsl(var(--foreground-muted))' }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar 
                    dataKey="accuracy" 
                    fill="url(#gradient-primary)"
                    radius={[4, 4, 0, 0]}
                    className="animate-fade-in-up"
                  />
                  <defs>
                    <linearGradient id="gradient-primary" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--primary))" />
                      <stop offset="100%" stopColor="hsl(var(--accent))" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Practice Distribution Pie Chart */}
          <Card className="lg:col-span-5 glass-card border-0 animate-fade-in-up stagger-2">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-foreground flex items-center">
                <BookOpen className="w-5 h-5 mr-2 text-secondary" />
                Practice Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={skillsData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    dataKey="attempts"
                    className="animate-scale-in"
                  >
                    {skillsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {skillsData.map((skill, index) => (
                  <div key={skill.skill} className="flex items-center text-sm">
                    <div 
                      className="w-3 h-3 rounded-full mr-2" 
                      style={{ backgroundColor: skill.color }}
                    />
                    <span className="text-foreground-muted">{skill.skill}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Overall Mastery */}
          <Card className="lg:col-span-5 glass-card border-0 animate-fade-in-up stagger-3">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-foreground flex items-center">
                <Award className="w-5 h-5 mr-2 text-accent" />
                Overall Mastery
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="relative w-40 h-40 mx-auto mb-6">
                <div 
                  className="absolute inset-0 rounded-full bg-gradient-primary opacity-20"
                  style={{
                    background: `conic-gradient(hsl(var(--primary)) ${overallAccuracy * 3.6}deg, hsl(var(--muted)) 0deg)`
                  }}
                />
                <div className="absolute inset-4 glass-surface rounded-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary animate-fade-in-up">
                      {overallAccuracy}%
                    </div>
                    <div className="text-sm text-muted-foreground">Mastery</div>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="glass-surface p-3 rounded-lg">
                  <div className="text-lg font-semibold text-foreground">{sessionCount}</div>
                  <div className="text-xs text-muted-foreground">Sessions</div>
                </div>
                <div className="glass-surface p-3 rounded-lg">
                  <div className="text-lg font-semibold text-foreground">4.2</div>
                  <div className="text-xs text-muted-foreground">Avg. Skills/Session</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Learning Progress Trend */}
          <Card className="lg:col-span-7 glass-card border-0 animate-fade-in-up stagger-4">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-foreground flex items-center">
                <TrendingUp className="w-5 h-5 mr-2 text-success" />
                Learning Progress Over Time
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={trendsData}>
                  <defs>
                    <linearGradient id="gradient-area" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" />
                  <XAxis 
                    dataKey="date" 
                    tick={{ fill: 'hsl(var(--foreground-muted))', fontSize: 12 }}
                    tickFormatter={(value) => new Date(value).toLocaleDateString()}
                  />
                  <YAxis tick={{ fill: 'hsl(var(--foreground-muted))' }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="accuracy"
                    stroke="hsl(var(--primary))"
                    strokeWidth={3}
                    fill="url(#gradient-area)"
                    className="animate-fade-in-left"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Focus Areas Table */}
          <Card className="lg:col-span-12 glass-card border-0 animate-fade-in-up stagger-5">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-foreground">
                Top Focus Areas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-muted">
                      <th className="text-left py-3 text-foreground font-semibold">Skill</th>
                      <th className="text-left py-3 text-foreground font-semibold">Accuracy</th>
                      <th className="text-left py-3 text-foreground font-semibold">Attempts</th>
                      <th className="text-left py-3 text-foreground font-semibold">Recommendation</th>
                      <th className="text-left py-3 text-foreground font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {focusAreas.map((area, index) => (
                      <tr 
                        key={area.skill} 
                        className={cn(
                          "border-b border-muted/30 hover:bg-surface/20 transition-colors",
                          `animate-fade-in-up stagger-${index + 1}`
                        )}
                      >
                        <td className="py-4 text-foreground font-medium">{area.skill}</td>
                        <td className="py-4">
                          <Badge 
                            variant={area.accuracy >= 85 ? "default" : "secondary"}
                            className={area.accuracy >= 85 ? "bg-success/20 text-success" : "bg-danger/20 text-danger"}
                          >
                            {area.accuracy}%
                          </Badge>
                        </td>
                        <td className="py-4 text-foreground-muted">{area.attempts}</td>
                        <td className="py-4 text-foreground-muted text-sm">{area.recommendation}</td>
                        <td className="py-4">
                          <Button size="sm" className="bg-gradient-primary hover:opacity-90 interactive-scale focus-ring">
                            Practice
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Navigation />
    </div>
  );
};

export default Progress;