import folderIcon from 'figma:asset/ed90b8a143379176feef02c7893e1c26af16c0d7.png';

export function FolderIcon() {
  return (
    <img 
      src={folderIcon} 
      alt="Folder" 
      width="48" 
      height="48"
      className="pointer-events-none"
    />
  );
}
