import Plot from "../../components/plot"
import My_header from "../../components/header";

export default function AboutPage() {
  return (
    <>
    <My_header></My_header>

      <div className="p-[25px]">
        <div className="flex">
            <div className="w-1/2">
              <Plot title="plot1"/>
            </div>

            <div className="w-1/2">
              <Plot title="plot2"/>
            </div>

            <div className="w-1/2">
              <Plot title="plot3"/>
            </div>
        </div>

         <div className="flex">
            <div className="w-1/2">
              <Plot title="plot4"/>
            </div>

            <div className="w-1/2">
              <Plot title="plot5"/>
            </div>

            <div className="w-1/2">
              <Plot title="plot6"/>
            </div>
        </div>

         <div className="flex">
            <div className="w-1/2">
              <Plot title="plot7"/>
            </div>

            <div className="w-1/2">
              <Plot title="plot8"/>
            </div>

            <div className="w-1/2">
              <Plot title="plot9" />
            </div>
        </div>
      </div>

    </>
  );
}