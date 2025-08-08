import './Dashboard.css';
import MainComponent from '../../Components/card/ourMainComponent';
import Charts from '../../Components/charts/Charts';
import Roundchart from '../../Components/charts/Roundchart';
import Workoutlist from '../../Components/workout/Workoutlist';

function Dashboard() {
  return (
    <div className="dashboard-container">
      <div className="container-fluid px-4 py-4">

        {/* Main Header Cards */}
        <section className="main-summary mb-4">
          <MainComponent />
        </section>

        <div className="row">

          {/* Workout List Section */}
          <div className="col-lg-4 mb-4">
            <section className="workout-section shadow-sm p-3 bg-white rounded">
              <h5 className="mb-3">Your Workouts</h5>
              <Workoutlist />
            </section>
          </div>

          {/* Charts Section */}
          <div className="col-lg-8">
            <div className="row">
              <div className="col-md-6 mb-4">
                <section className="chart-section shadow-sm p-3 bg-white rounded">
                  <h5 className="mb-3">Progress Chart</h5>
                  <Charts />
                </section>
              </div>
              <div className="col-md-6 mb-4">
                <section className="roundchart-section shadow-sm p-3 bg-white rounded">
                  <h5 className="mb-3">Workout Breakdown</h5>
                  <Roundchart />
                </section>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Dashboard;
