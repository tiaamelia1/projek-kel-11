export default function PageHeader({ title, subtitle, rightContent }) {
  return (
    <div className="flex justify-between items-start mb-7">
      <div>
        <h1 className="text-3xl font-black">{title}</h1>
        {subtitle && <p className="text-gray-500 mt-1">{subtitle}</p>}
      </div>

      {rightContent}
    </div>
  );
}