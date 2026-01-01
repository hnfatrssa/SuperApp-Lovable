import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Download, FileText, Target, Users, TrendingUp, DollarSign, Clock, CheckCircle } from 'lucide-react';

export default function BRDPage() {
  const handleDownloadPDF = () => {
    const content = document.getElementById('brd-content');
    if (content) {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>Business Requirements Document - Superapp</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 40px; line-height: 1.6; }
              h1 { color: #1a1a1a; border-bottom: 2px solid #3b82f6; padding-bottom: 10px; }
              h2 { color: #2563eb; margin-top: 30px; }
              h3 { color: #374151; }
              table { width: 100%; border-collapse: collapse; margin: 15px 0; }
              th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
              th { background: #f3f4f6; }
            </style>
          </head>
          <body>
            ${content.innerHTML}
          </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.print();
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Business Requirements Document (BRD)</h1>
          <p className="text-muted-foreground">Business objectives, stakeholders, and high-level requirements</p>
        </div>
        <Button onClick={handleDownloadPDF} className="gap-2">
          <Download className="w-4 h-4" />
          Download PDF
        </Button>
      </div>

      <div id="brd-content" className="space-y-6">
        {/* Document Info */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Document Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Document Version:</span>
                <span className="ml-2 font-medium">1.0.0</span>
              </div>
              <div>
                <span className="text-muted-foreground">Last Updated:</span>
                <span className="ml-2 font-medium">{new Date().toLocaleDateString()}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Project Name:</span>
                <span className="ml-2 font-medium">Superapp Mobile Platform</span>
              </div>
              <div>
                <span className="text-muted-foreground">Status:</span>
                <span className="ml-2 font-medium text-green-600">Approved</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Executive Summary */}
        <Card>
          <CardHeader>
            <CardTitle>1. Executive Summary</CardTitle>
          </CardHeader>
          <CardContent className="prose prose-sm max-w-none">
            <p className="text-muted-foreground">
              The Superapp Mobile Platform is a comprehensive digital solution designed to consolidate 
              multiple services into a single, unified mobile experience. This platform aims to increase 
              user engagement, streamline service delivery, and provide a centralized content management 
              system for administrators.
            </p>
            <div className="bg-muted/50 p-4 rounded-lg mt-4">
              <h4 className="font-semibold text-foreground mb-2">Key Business Drivers:</h4>
              <ul className="list-disc list-inside text-muted-foreground space-y-1">
                <li>Consolidate fragmented digital services into one platform</li>
                <li>Reduce operational costs through centralized management</li>
                <li>Improve user engagement and retention rates</li>
                <li>Enable rapid content updates without technical intervention</li>
                <li>Provide data-driven insights for business decisions</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        {/* Business Objectives */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              2. Business Objectives
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-muted">
                    <th className="border border-border p-3 text-left">ID</th>
                    <th className="border border-border p-3 text-left">Objective</th>
                    <th className="border border-border p-3 text-left">Success Metric</th>
                    <th className="border border-border p-3 text-left">Target</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">BO-001</td>
                    <td className="border border-border p-3">Increase user engagement</td>
                    <td className="border border-border p-3">Daily Active Users (DAU)</td>
                    <td className="border border-border p-3">+40% within 6 months</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">BO-002</td>
                    <td className="border border-border p-3">Reduce content update time</td>
                    <td className="border border-border p-3">Time to publish new content</td>
                    <td className="border border-border p-3">&lt; 5 minutes</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">BO-003</td>
                    <td className="border border-border p-3">Improve service accessibility</td>
                    <td className="border border-border p-3">Service discovery rate</td>
                    <td className="border border-border p-3">+60% feature usage</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">BO-004</td>
                    <td className="border border-border p-3">Reduce support tickets</td>
                    <td className="border border-border p-3">Support ticket volume</td>
                    <td className="border border-border p-3">-30% reduction</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-mono text-xs">BO-005</td>
                    <td className="border border-border p-3">Enable mobile-first experience</td>
                    <td className="border border-border p-3">Mobile session percentage</td>
                    <td className="border border-border p-3">&gt; 80% of total traffic</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Stakeholders */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              3. Stakeholders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-muted">
                    <th className="border border-border p-3 text-left">Stakeholder Group</th>
                    <th className="border border-border p-3 text-left">Role</th>
                    <th className="border border-border p-3 text-left">Interest</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr>
                    <td className="border border-border p-3 font-semibold">Executive Sponsor</td>
                    <td className="border border-border p-3">Project approval and funding</td>
                    <td className="border border-border p-3">ROI, strategic alignment</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-semibold">Product Owner</td>
                    <td className="border border-border p-3">Feature prioritization</td>
                    <td className="border border-border p-3">User satisfaction, feature adoption</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-semibold">Marketing Team</td>
                    <td className="border border-border p-3">Content management</td>
                    <td className="border border-border p-3">Campaign execution, engagement</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-semibold">IT Operations</td>
                    <td className="border border-border p-3">Infrastructure support</td>
                    <td className="border border-border p-3">System stability, security</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-semibold">End Users</td>
                    <td className="border border-border p-3">Primary consumers</td>
                    <td className="border border-border p-3">Ease of use, value delivery</td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3 font-semibold">Content Admins</td>
                    <td className="border border-border p-3">CMS operators</td>
                    <td className="border border-border p-3">Efficient workflows, usability</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Business Requirements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-primary" />
              4. Business Requirements
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h4 className="font-semibold text-foreground mb-3">4.1 User-Facing Requirements</h4>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-muted">
                      <th className="border border-border p-3 text-left">ID</th>
                      <th className="border border-border p-3 text-left">Requirement</th>
                      <th className="border border-border p-3 text-left">Priority</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    <tr>
                      <td className="border border-border p-3 font-mono text-xs">BR-U-001</td>
                      <td className="border border-border p-3">Users shall access all services from a single mobile application</td>
                      <td className="border border-border p-3"><span className="text-red-600 font-medium">Must Have</span></td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-mono text-xs">BR-U-002</td>
                      <td className="border border-border p-3">Users shall receive timely notifications about important updates</td>
                      <td className="border border-border p-3"><span className="text-red-600 font-medium">Must Have</span></td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-mono text-xs">BR-U-003</td>
                      <td className="border border-border p-3">Users shall be able to search for services and content</td>
                      <td className="border border-border p-3"><span className="text-amber-600 font-medium">Should Have</span></td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-mono text-xs">BR-U-004</td>
                      <td className="border border-border p-3">Users shall access the application offline (cached content)</td>
                      <td className="border border-border p-3"><span className="text-green-600 font-medium">Nice to Have</span></td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-mono text-xs">BR-U-005</td>
                      <td className="border border-border p-3">Users shall customize their experience (theme preferences)</td>
                      <td className="border border-border p-3"><span className="text-amber-600 font-medium">Should Have</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-foreground mb-3">4.2 Administrative Requirements</h4>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-muted">
                      <th className="border border-border p-3 text-left">ID</th>
                      <th className="border border-border p-3 text-left">Requirement</th>
                      <th className="border border-border p-3 text-left">Priority</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    <tr>
                      <td className="border border-border p-3 font-mono text-xs">BR-A-001</td>
                      <td className="border border-border p-3">Admins shall manage content without developer assistance</td>
                      <td className="border border-border p-3"><span className="text-red-600 font-medium">Must Have</span></td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-mono text-xs">BR-A-002</td>
                      <td className="border border-border p-3">Admins shall have role-based access to CMS features</td>
                      <td className="border border-border p-3"><span className="text-red-600 font-medium">Must Have</span></td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-mono text-xs">BR-A-003</td>
                      <td className="border border-border p-3">Admins shall schedule content publication</td>
                      <td className="border border-border p-3"><span className="text-amber-600 font-medium">Should Have</span></td>
                    </tr>
                    <tr>
                      <td className="border border-border p-3 font-mono text-xs">BR-A-004</td>
                      <td className="border border-border p-3">Admins shall access analytics and usage reports</td>
                      <td className="border border-border p-3"><span className="text-amber-600 font-medium">Should Have</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Scope */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              5. Scope
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="bg-green-500/5 border border-green-500/20 p-4 rounded-lg">
                <h5 className="font-semibold text-green-600 mb-2">In Scope</h5>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Mobile-first web application (PWA)</li>
                  <li>• Content Management System (CMS)</li>
                  <li>• Banner and promotional content</li>
                  <li>• Feature/service grid management</li>
                  <li>• News and article publishing</li>
                  <li>• In-app notifications</li>
                  <li>• User role management</li>
                  <li>• Dark/Light theme support</li>
                </ul>
              </div>
              <div className="bg-red-500/5 border border-red-500/20 p-4 rounded-lg">
                <h5 className="font-semibold text-red-600 mb-2">Out of Scope</h5>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Native mobile applications (iOS/Android)</li>
                  <li>• E-commerce transactions</li>
                  <li>• User registration/authentication (end users)</li>
                  <li>• Third-party API integrations</li>
                  <li>• Multi-language support (Phase 2)</li>
                  <li>• Advanced analytics dashboard (Phase 2)</li>
                  <li>• Push notifications (native)</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Budget & Timeline */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              6. Timeline & Milestones
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-muted">
                    <th className="border border-border p-3 text-left">Phase</th>
                    <th className="border border-border p-3 text-left">Milestone</th>
                    <th className="border border-border p-3 text-left">Duration</th>
                    <th className="border border-border p-3 text-left">Status</th>
                  </tr>
                </thead>
                <tbody className="text-muted-foreground">
                  <tr>
                    <td className="border border-border p-3">Phase 1</td>
                    <td className="border border-border p-3">Requirements & Design</td>
                    <td className="border border-border p-3">2 weeks</td>
                    <td className="border border-border p-3"><span className="text-green-600">✓ Complete</span></td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3">Phase 2</td>
                    <td className="border border-border p-3">Core Development</td>
                    <td className="border border-border p-3">4 weeks</td>
                    <td className="border border-border p-3"><span className="text-green-600">✓ Complete</span></td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3">Phase 3</td>
                    <td className="border border-border p-3">CMS Development</td>
                    <td className="border border-border p-3">3 weeks</td>
                    <td className="border border-border p-3"><span className="text-green-600">✓ Complete</span></td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3">Phase 4</td>
                    <td className="border border-border p-3">Testing & QA</td>
                    <td className="border border-border p-3">2 weeks</td>
                    <td className="border border-border p-3"><span className="text-blue-600">In Progress</span></td>
                  </tr>
                  <tr>
                    <td className="border border-border p-3">Phase 5</td>
                    <td className="border border-border p-3">Production Deployment</td>
                    <td className="border border-border p-3">1 week</td>
                    <td className="border border-border p-3"><span className="text-muted-foreground">Pending</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Success Criteria */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-primary" />
              7. Success Criteria
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                <span className="text-muted-foreground">All core features deployed and functional within timeline</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Content admins able to manage all content independently</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Application performs within acceptable load times (&lt;3s)</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                <span className="text-muted-foreground">Zero critical security vulnerabilities at launch</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                <span className="text-muted-foreground">User acceptance testing passed with &gt;90% satisfaction</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
