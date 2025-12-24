export default function My_footer() {
  return (
    <>
        <footer className="footer sm:footer-horizontal footer-center bg-base-200 text-base-content p-4">
            <aside>
                <p>Copyright © {new Date().getFullYear()} - All right reserved by YGA Industries Ltd</p>
            </aside>
        </footer>
    </>
  );
}