import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import "./../../App.css";

export default function MembresiasRegistro({
  TituloAccionABMC,
  AccionABMC,
  setAccionABMC,
  ItemMembresia,
  miembroObservado,
  GrabarMembresia,
  Volver,
  setButtonPopupRegistrar,
  buttonPopupRegistrar,
  tipoMembresia,
  setTipoMembresia,
  fetchTipoMembresia,
  fetchMembresias,
  tamañoPaginaMembresias,
  paginaMembresias,
  ItemsMembresias,
}) {
  useEffect(() => {
    fetchMembresias(paginaMembresias, tamañoPaginaMembresias, miembroObservado.IdMiembro);
  }, [paginaMembresias, tamañoPaginaMembresias, miembroObservado.IdMiembro]);
  const [dates, setDates] = useState({
    startDate: ItemMembresia?.FechaInicio || "",
    endDate: ItemMembresia?.FechaFin || "",
  });
  const [duration, setDuration] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);
  const [finalAmount, setFinalAmount] = useState(0);
  const [selectedMembershipType, setSelectedMembershipType] = useState('');
  const [activeMembership, setActiveMembership] = useState(null);

  const { register, handleSubmit, setValue, formState: { errors, isValid, isSubmitted } } = useForm({
    defaultValues: {
      IdMiembro: miembroObservado.IdMiembro || 0,
      IdTipoMembresia: '',
      FechaInicio: "",
      FechaFin: "",
      Descuento: 0,
      MontoTotal: 0,
      MontoFinal: 0,
      Duracion: 0,
      FechaMin: new Date().toISOString().split("T")[0],
    },
  });

  useEffect(() => {
    if (dates.startDate && duration > 0) {
      const startDate = new Date(dates.startDate);
      const endDate = new Date(startDate.setMonth(startDate.getMonth() + parseInt(duration, 10)));
      const formattedEndDate = endDate.toISOString().split("T")[0];
      setDates((prev) => ({ ...prev, endDate: formattedEndDate }));
      setValue("FechaFin", formattedEndDate);
    }
  }, [dates.startDate, duration, setValue]);

  useEffect(() => {
    if (dates.startDate) {
      const minEndDate = new Date(dates.startDate);
      minEndDate.setDate(minEndDate.getDate() + 1);
      setValue("FechaMin", minEndDate.toISOString().split("T")[0]);
    }
  }, [dates.startDate, setValue]);

  useEffect(() => {
    register("IdMiembro", { valueAsNumber: true });
  }, [duration, register, setValue]);

  useEffect(() => {
    let calculatedFinalAmount = totalAmount;
    if (discount > 0) {
      calculatedFinalAmount = totalAmount - (totalAmount * (discount / 100));
    }
    setFinalAmount(calculatedFinalAmount);
    setValue("MontoFinal", calculatedFinalAmount);
  }, [totalAmount, discount, setValue]);

  useEffect(() => {
    if (selectedMembershipType) {
      const selectedType = tipoMembresia.find(type => type.IdTipoMembresia === parseInt(selectedMembershipType));
      const calculatedTotalAmount = (selectedType?.Cuota || 0) * duration;
      setTotalAmount(calculatedTotalAmount);
      setValue("MontoTotal", calculatedTotalAmount);
    }
  }, [selectedMembershipType, duration, setValue, tipoMembresia]);

  useEffect(() => {
    fetchActiveMembership();
  }, []);

  const fetchActiveMembership = () => {
    const memberships = ItemsMembresias;
    const active = memberships.find(m => new Date(m.FechaFin) >= new Date());
    setActiveMembership(active);
  };

  const onSubmit = (data) => {
    data.MontoFinal = finalAmount.toFixed(2); // Ensure finalAmount is saved correctly
    data.Descuento = discount / 100; // Convert discount to a fraction before submitting
    GrabarMembresia(data);
    setButtonPopupRegistrar(false);
  };

  return (
    <div>
      <div>
        <h3 className="heading3">{miembroObservado.Nombre} {miembroObservado.Apellido}</h3>
        <h3 className="heading3">ID: {miembroObservado.IdMiembro}</h3>
      </div>
      {activeMembership ? (
        <div className="alert alert-warning">
          Hay una membresía activa hasta {new Date(activeMembership.FechaFin).toLocaleDateString()}.
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="container-fluid">
            <fieldset>
              <FormField
                label="Fecha Inicio"
                type="date"
                defaultValue={dates.startDate}
                register={register}
                registerName="FechaInicio"
                onChange={(e) => {
                  const newDate = e.target.value;
                  setDates((prev) => ({ ...prev, startDate: newDate }));
                  setValue("FechaInicio", newDate);
                }}
                error={errors?.FechaInicio}
              />

              <FormField
                label="Duración (meses)"
                type="number"
                defaultValue={duration}
                register={register}
                registerName="Duracion"
                onChange={(e) => setDuration(parseInt(e.target.value, 10))}
                error={errors?.Duracion}
              />

              <FormField
                label="Fecha Fin"
                type="date"
                defaultValue={dates.endDate}
                register={register}
                registerName="FechaFin"
                onChange={(e) => {
                  const newDate = e.target.value;
                  setDates((prev) => ({ ...prev, endDate: newDate }));
                  setValue("FechaFin", newDate);
                }}
                error={errors?.FechaFin}
              />

              <SelectField
                label="Tipo de Membresía"
                value={selectedMembershipType}
                register={register}
                registerName="IdTipoMembresia"
                onChange={(e) => setSelectedMembershipType(e.target.value)}
                options={tipoMembresia?.map(type => ({
                  value: type.IdTipoMembresia,
                  label: type.Nombre,
                }))}
                error={errors?.IdTipoMembresia}
              />

              <FormField
                label="Descuento (%)"
                type="number"
                defaultValue={discount}
                register={register}
                registerName="Descuento"
                onChange={(e) => setDiscount(parseFloat(e.target.value))}
                error={errors?.Descuento}
              />

              <FormField
                label="Monto Total"
                type="number"
                value={totalAmount}
                register={register}
                registerName="MontoTotal"
                error={errors?.MontoTotal}
                readOnly={true}
                style={{ background: "gray", borderColor: "gray" }}
              />

              <FormField
                label="Monto Final"
                type="number"
                value={finalAmount}
                register={register}
                registerName="MontoFinal"
                error={errors?.MontoFinal}
                readOnly={true}
                style={{ background: "gray", borderColor: "gray" }}
              />

              <FormField
                label="Id Miembro"
                type="number"
                defaultValue={miembroObservado.IdMiembro}
                register={register}
                registerName="IdMiembro"
                error={errors?.IdMiembro}
                readOnly={true}
                style={{ background: "gray", borderColor: "gray" }}
              />
            </fieldset>

            <hr />

            <div className="row justify-content-center">
              <div className="col text-center botones">
                <button type="submit" className="btn btn-primary">
                  <i className="fa fa-check"></i> Grabar
                </button>
              </div>
            </div>

            {!isValid && isSubmitted && (
              <div className="row alert alert-danger mensajesAlert">
                <i className="fa fa-exclamation-sign"></i>
                Revisar los datos ingresados...
              </div>
            )}
          </div>
        </form>
      )}
    </div>
  );
}

function FormField({ label, type, defaultValue, value, register, registerName, onChange, error, readOnly, style }) {
  return (
    <div className="row mb-3 mt-3">
      <div className="col-sm-4 col-md-3 offset-md-1">
        <label className="col-form-label" htmlFor={registerName} style={{ color: "#D7FB00" }}>
          {label}<span className="text-danger">*</span>:
        </label>
      </div>
      <div className="col-sm-8 col-md-6">
        <input
          type={type}
          defaultValue={defaultValue}
          value={value}
          {...register(registerName, { required: { value: true, message: `${label} es requerida` }, valueAsNumber: type === "number" })}
          onChange={onChange}
          className={"form-control " + (error ? "is-invalid" : "")}
          readOnly={readOnly}
          style={style}
        />
        <div className="invalid-feedback">
          {error?.message}
        </div>
      </div>
    </div>
  );
}

function SelectField({ label, value, register, registerName, onChange, options, error }) {
  return (
    <div className="row mb-3 mt-3">
      <div className="col-sm-4 col-md-3 offset-md-1">
        <label className="col-form-label" htmlFor={registerName} style={{ color: "#D7FB00" }}>
          {label}<span className="text-danger">*</span>:
        </label>
      </div>
      <div className="col-sm-8 col-md-6">
        <select
          className={"form-select " + (error ? "is-invalid" : "")}
          aria-label="Default select example"
          {...register(registerName, { required: { value: true, message: `${label} es requerida` } })}
          value={value}
          onChange={onChange}
        >
          <option value="" disabled>Selecciona una opción</option>
          {options.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {error && (
          <div className="invalid-feedback">
            {error.message}
          </div>
        )}
      </div>
    </div>
  );
}