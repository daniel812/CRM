import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { submitAvailabilityLead, submitOwnerRequest, submitVisitLead } from '../lib/api';

const Field = ({ name, register, type = 'text' }: any) => <input className="border p-2 w-full" type={type} {...register(name)} placeholder={name} />;

export const VisitForm = ({ propertyId }: { propertyId: number }) => {
  const schema = yup.object({ name: yup.string().required(), email: yup.string().email().required(), whatsapp: yup.string().required(), visit_date: yup.string().required() });
  const { register, handleSubmit } = useForm({ resolver: yupResolver(schema) });
  return <form className="space-y-2" onSubmit={handleSubmit((values) => submitVisitLead({ ...values, property_id: propertyId }))}><Field name="name" register={register} /><Field name="email" register={register} /><Field name="whatsapp" register={register} /><Field name="visit_date" type="date" register={register} /><button className="bg-brand-500 text-white px-3 py-2">Enviar visita</button></form>;
};

export const AvailabilityForm = ({ propertyId }: { propertyId: number }) => {
  const schema = yup.object({ name: yup.string().required(), email: yup.string().email().required(), whatsapp: yup.string().required(), check_in_date: yup.string().required(), months_to_stay: yup.number().required(), guests: yup.number().required() });
  const { register, handleSubmit } = useForm({ resolver: yupResolver(schema) });
  return <form className="space-y-2" onSubmit={handleSubmit((values) => submitAvailabilityLead({ ...values, property_id: propertyId }))}><Field name="name" register={register} /><Field name="email" register={register} /><Field name="whatsapp" register={register} /><Field name="check_in_date" type="date" register={register} /><Field name="months_to_stay" type="number" register={register} /><Field name="guests" type="number" register={register} /><button className="bg-brand-500 text-white px-3 py-2">Enviar disponibilidad</button></form>;
};

export const OwnerRequestForm = () => {
  const schema = yup.object({ first_name: yup.string().required(), last_name: yup.string().required(), email: yup.string().email().required(), whatsapp: yup.string().required(), operation: yup.string().required(), location: yup.string().required(), expected_price: yup.number().required() });
  const { register, handleSubmit } = useForm({ resolver: yupResolver(schema) });
  return <form className="space-y-2" onSubmit={handleSubmit((values) => submitOwnerRequest(values))}><Field name="first_name" register={register} /><Field name="last_name" register={register} /><Field name="email" register={register} /><Field name="whatsapp" register={register} /><select className="border p-2 w-full" {...register('operation')}><option value="vender">vender</option><option value="rentar">rentar</option></select><Field name="location" register={register} /><Field name="expected_price" type="number" register={register} /><Field name="image_url" register={register} /><button className="bg-brand-500 text-white px-3 py-2">Registrar</button></form>;
};
