import { FileText, File } from "lucide-react";

const ResultsPanel = ({ results }) => (
  <div className="p-6">
    <h2 className="text-lg font-semibold mb-4 text-green-700">Results</h2>
    <div className="space-y-4">
      {(!results || !results.length) && (
        <p className="text-gray-400">No results yet.</p>
      )}
      {results?.map((doc, i) => (
        <a
          key={i}
          href={doc.url}
          target="_blank"
          rel="noopener"
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-50 border shadow-sm"
        >
          {doc.type === "pdf" ? (
            <FilePdf className="text-red-500" />
          ) : (
            <FileText className="text-green-600" />
          )}
          <span className="truncate">{doc.url}</span>
        </a>
      ))}
    </div>
  </div>
);
export default ResultsPanel;
